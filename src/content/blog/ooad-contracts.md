---
title: "不變量與契約:先寫下系統要保證什麼"
date: 2026-12-12
category: tech
description: "驗證不是到處加 if。拿 SportRecorder 裡「店家的地址跟著位置走」這條規則講清楚三件事:操作契約寫的是操作之後的世界,不變量是哪條路都得成立的那句話,而 Meyer 的 Design by Contract 真正在問的是誰負責檢查——守的人只能有一個。"
tags:
  - ooad
  - design-by-contract
  - kotlin
series: "OOAD 我以為我懂"
seriesOrder: 4
comments: true
draft: false
---
[[ooad-use-case|第二篇]]用 use case 列出每一種「萬一」,[[ooad-domain-model|上一篇]]問了問題裡有哪些概念。這篇夾在兩者中間:**使用者做完一步之後,系統得保證什麼是真的?**

先看 SportRecorder 的兩個 commit,同一天,相隔兩分鐘:

```text
f8297d2  10-18 21:20  feat(venue): allow same-name venues and give venues an address
1271c0f  10-18 21:22  fix(venue): a merge that moves the survivor clears its address
```

第一個讓店家有了地址,連帶多了一條規則:**地址描述的是店家現在的位置,所以位置換了,舊地址要跟著走。** 讓店家位置改變的路有三條,第一個 commit 照顧到了兩條;第三條是合併——兩家店併成一家,留下來的那家沒有位置時,會接收另一家的位置。這條路忘了清地址,於是會出現「位置在 A、地址寫著 B」的店家。第二個 commit 補的就是它。

這次是在同一個 PR 合併之前抓到的,沒有出事。值得看的是它為什麼會漏:**這條規則不住在任何一個地方,是每一條路各自記得。**

## 從 use case 到系統操作

Use case 是一段文字;程式收到的不是文字,是一個一個的請求。Craig Larman 在 *Applying UML and Patterns*(第三版第十章)把這一層畫成**系統循序圖**(system sequence diagram,SSD):

> A system sequence diagram is a picture that shows, for one particular scenario of a use case, the events that external actors generate, their order, and inter-system events.

圖上只有兩個角色:actor 和整個系統,系統是個黑箱——*All systems are treated as a black box*。actor 每做一步,就送出一個**系統事件**,由一個**系統操作**(system operation)接住。「貼上 Google 地圖連結,修正店家的位置」這一段 use case,落到 SSD 上就是一個操作:

```kotlin
venues.setPosition(venueId, lat, lng, address)
```

這一層的好處是把範圍縮小了:畫面怎麼排、按鈕在哪都先不管,只問**這個操作做完,世界變成什麼樣子。**

## 操作契約:寫的是「之後」的世界

Larman 給這個問題一個固定格式,叫**操作契約**(operation contract)。四欄:

| 欄位 | Larman 的定義 | `setPosition` 的版本 |
|---|---|---|
| Operation | 操作名稱與參數 | `setPosition(venueId, lat, lng, address)` |
| Cross References | 會用到它的 use case | 編輯店家;貼上地圖連結修正位置 |
| **前置條件** | 操作開始前,系統狀態裡值得記下的假設 | 有一家 id 是 `venueId` 的店家 |
| **後置條件** | 操作完成後,領域模型裡物件的狀態 | 店家的位置**是**新的;位置真的變了的話,地址**是**帶來的那個,沒帶就**是**空的;位置沒變的話,什麼都沒被寫 |

他說後置條件是 *the most important section*,而且有一個很容易被忽略的要求:

> Postconditions are not actions to be performed during the operation; rather, they are observations about the domain model objects that are true when the operation has finished—after the smoke has cleared.

後置條件不是步驟,是**煙散了之後看得到的事實**。他甚至要求用過去式寫(*was ...*),就是為了不讓人寫成「先查出店家、再更新座標、再把地址設成 null」——那是設計,不是契約。上面那一欄的三個「是」,講的都是結果。

SportRecorder 的 repository 介面其實已經寫了這份契約,只是寫成註解:

```kotlin
// VenueRepository.kt
/**
 * Moves the venue, and the old address goes with the old position: it becomes [address] — the one a
 * Maps link gives with its pin, stored trimmed — or none, to be looked up again. Re-applying the same
 * position is not a move: nothing is written and the address stays.
 */
suspend fun setPosition(venueId: Int, lat: Double?, lng: Double?, address: String? = null)
```

每一句都是後置條件:舊地址跟著舊位置走、新地址是連結帶來的、同一個位置不算搬家。

Larman 也說了契約不必每個操作都寫:*If developers can comfortably understand what to do without them, then avoid writing contracts.* 他的建議是只寫 *the most complex and subtle system operations*。`touch`(更新最後使用時間)不需要;`setPosition` 需要,因為「位置沒變就什麼都不寫」這一句,光看 use case 推不出來。

## 不變量:哪一條路都得成立的那句話

後置條件屬於一個操作。可是開頭那條規則不屬於任何一個操作——不管店家的位置是怎麼變的,它都得成立。這種句子叫**不變量**(invariant)。

Larman 這一章刻意沒講它(*Invariants have not been used in this chapter for the sake of simplicity*),要回到它的出處:Bertrand Meyer 的 Design by Contract。Meyer 1992 年那篇〈Applying "Design by Contract"〉的定義是:

> The invariant must be preserved by every exported routine of the class... Any such routine must guarantee that the invariant is satisfied on exit if it was satisfied on entry.

**每一個**對外的操作,進來時成立,出去時也要成立。開頭的規則寫成不變量就是一句:**店家的地址,描述的是它現在的位置。** 然後去數有幾個操作會改變位置:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 330" role="img" aria-label="左右對照,同一條不變量「店家的地址描述它現在的位置」住在哪裡。左邊是現在:三條會改變位置的路——搬家 setPosition、第一次有位置 findOrCreate、合併時接收位置 merge——各自寫一份「換掉或清掉地址」;合併那一條用紅字標著第一版漏了,兩分鐘後 1271c0f 補上。下方列出這條規則被寫下的六個地方:Venue 的註解、VenueRepository 的註解、VenueRepositoryImpl、VenueDao 的 SQL,以及兩份 FakeVenueRepository。右邊是判決,還沒落地:三條路都經過同一個地方 Venue.moveTo,由它決定新位置和新地址;repository 只負責在一個交易裡讀、算、寫,fake 也不必再抄一份規則。" style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad4a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="158" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">現在:每條路自己記得</text>
    <rect x="16" y="36" width="284" height="276" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="30" y="52" width="122" height="40" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="91" y="69" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">搬家</text>
    <text x="91" y="84" fill="#9aa4b2" font-size="9" text-anchor="middle">setPosition</text>
    <line x1="152" y1="72" x2="174" y2="72" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="178" y="56" width="108" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="232" y="76" fill="#d6a45c" font-size="9.5" text-anchor="middle">換掉地址(一份)</text>
    <rect x="30" y="104" width="122" height="40" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="91" y="121" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">第一次有位置</text>
    <text x="91" y="136" fill="#9aa4b2" font-size="9" text-anchor="middle">findOrCreate</text>
    <line x1="152" y1="124" x2="174" y2="124" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="178" y="108" width="108" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="232" y="128" fill="#d6a45c" font-size="9.5" text-anchor="middle">換掉地址(一份)</text>
    <rect x="30" y="156" width="122" height="40" rx="7" fill="#262b3a" stroke="#e05a7d" stroke-width="1.3"/>
    <text x="91" y="173" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">合併時接收位置</text>
    <text x="91" y="188" fill="#9aa4b2" font-size="9" text-anchor="middle">merge</text>
    <line x1="152" y1="176" x2="174" y2="176" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="178" y="160" width="108" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="232" y="180" fill="#d6a45c" font-size="9.5" text-anchor="middle">清掉地址(一份)</text>
    <text x="158" y="214" fill="#fca5a5" font-size="9.5" text-anchor="middle">第一版漏了這一份,兩分鐘後 1271c0f 補上</text>
    <line x1="30" y1="230" x2="286" y2="230" stroke="#3a4154" stroke-width="1"/>
    <text x="158" y="250" fill="#9aa4b2" font-size="9.5" text-anchor="middle">同一條規則寫在六個地方:</text>
    <text x="158" y="270" fill="#9aa4b2" font-size="9.5" text-anchor="middle">Venue 與 VenueRepository 的註解、</text>
    <text x="158" y="288" fill="#9aa4b2" font-size="9.5" text-anchor="middle">VenueRepositoryImpl、VenueDao 的 SQL、兩份 fake</text>
    <text x="482" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">判決:一個地方守(還沒落地)</text>
    <rect x="340" y="36" width="284" height="276" rx="10" fill="#1f2330" stroke="#4f6df5" stroke-width="1.6"/>
    <rect x="352" y="52" width="80" height="34" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="392" y="73" fill="#e6e6e6" font-size="10" text-anchor="middle">搬家</text>
    <rect x="442" y="52" width="80" height="34" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="482" y="73" fill="#e6e6e6" font-size="10" text-anchor="middle">第一次有位置</text>
    <rect x="532" y="52" width="80" height="34" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="572" y="73" fill="#e6e6e6" font-size="10" text-anchor="middle">合併</text>
    <line x1="392" y1="86" x2="452" y2="118" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <line x1="482" y1="86" x2="482" y2="118" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <line x1="572" y1="86" x2="512" y2="118" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="384" y="122" width="196" height="66" rx="8" fill="#26324a" stroke="#4f6df5" stroke-width="1.8"/>
    <text x="482" y="143" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">Venue.moveTo(位置, 地址)</text>
    <text x="482" y="162" fill="#d6a45c" font-size="9.5" text-anchor="middle">同一個位置不算搬家</text>
    <text x="482" y="178" fill="#d6a45c" font-size="9.5" text-anchor="middle">搬了:地址換成帶來的,或清空</text>
    <line x1="482" y1="188" x2="482" y2="216" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="384" y="220" width="196" height="44" rx="8" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="482" y="238" fill="#e6e6e6" font-size="10" text-anchor="middle">repository</text>
    <text x="482" y="254" fill="#9aa4b2" font-size="9.5" text-anchor="middle">一個交易裡:讀、算、寫</text>
    <text x="482" y="288" fill="#9aa4b2" font-size="9.5" text-anchor="middle">fake 只負責存,不必再抄一份規則</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">同一條不變量的兩種住法。左邊每多一條會改位置的路,就得有人記得再抄一份;右邊新的路只能經過那一個地方</figcaption>
</figure>

三條路,三份。[那個補上的 commit](https://github.com/Aidan79225/SportRecorder/commit/1271c0f) 的改動就是第三份:

```kotlin
// VenueRepositoryImpl.kt,merge 的一段(1271c0f)
-            val survivor = if (into.lat == null) {
-                into.copy(lat = from.lat, lng = from.lng, lastUsedAt = now)
+            // Adopting a position is a position change, so the survivor's address goes with it.
+            val survivor = if (into.lat == null && from.lat != null) {
+                into.copy(lat = from.lat, lng = from.lng, address = null, lastUsedAt = now)
```

註解那一句就是不變量本身,只是被寫在一條路的中間。這個 commit 的訊息最後一句也值得看:*both fakes mirror it*——測試用的兩份假 repository 也各自抄了這條規則,所以修一次,實作和兩份 fake 都得跟著改。執行這條規則的程式散在 `VenueRepositoryImpl`、`VenueDao` 的 SQL 和兩份 fake 裡,說明它的文字在 `Venue` 和 `VenueRepository` 的註解裡各寫一次——[債單](https://github.com/Aidan79225/SportRecorder/blob/a20fd0be7564cf4bfee6cb300a4da70d2a8cc0f4/docs/DEVELOPMENT.md)上記下了這一筆:**應有單一歸屬。**

## 誰負責檢查

Meyer 的 Design by Contract 常被記成三個名詞:前置條件(precondition)、後置條件(postcondition)、不變量。可是他那篇文章真正在講的是一份**合約的雙方**:

| | 義務 | 好處 |
|---|---|---|
| **呼叫端**(client) | 滿足前置條件 | 拿到後置條件保證的結果 |
| **被呼叫端**(supplier) | 做到後置條件 | 前置條件不成立的情況,**不用處理** |

*what is an obligation for one party is usually a benefit for the other*——一方的義務,就是另一方的好處。重點在最後一格:被呼叫端可以假設前置條件成立,不再檢查一次。Meyer 把這件事講成一條沒有例外的規則:

> Either you have the condition in the Require, or you have it in an If instruction in the body of the routine, but never in both.

而且他直接點名,這跟防禦性程式設計(defensive programming)是反過來的:「以防萬一」多加的檢查,只會增加複雜度——*the single worst obstacle to software quality*。

所以這篇要破的迷思是:**驗證 = 到處加 if。** 到處加 if 的系統,每一層都不確定上一層檢查過沒有,只好再檢查一次;等到規則要改,沒有人知道要改幾個地方。契約做的是另一件事——決定**這條規則歸誰守**,而守的人只能有一個。

拿 SportRecorder 的兩條規則來看,它們各有一個守門的人:

| 規則 | 守在哪 | 繞過它的路 |
|---|---|---|
| 不能記未來的時間 | `SaveEatRecordUseCase`:`if (record.time > now) return false` | 從備份還原,直接寫進 repository |
| 自訂斷食類型不重複 | `CreateCustomFastingTypeUseCase`:先問 `exists`,再 `add` | 一樣是還原;資料表上沒有唯一索引 |

守的人只有一個,這是對的。可是兩條都守在 use case 這一層,而 use case 不是唯一的入口。還原走的是另一個門,它靠的是一個沒寫下來的前提:**備份裡的資料,當初存的時候就檢查過了。**

下游看得出這個前提不太牢靠。統計頁的程式裡有一句註解:*a record dated in the future is left for the calendar to show, quietly*——一筆未來的紀錄不該存在,統計那邊卻還是替它準備了處理方式。上游沒把話講死,下游就得防著。這是到處加 if 的起點。

Meyer 對要守在哪一邊沒有給標準答案。他把它講成一道光譜:*"demanding" ones where the precondition is strong (putting the responsibility on clients) to "tolerant" ones where it is weak*——前置條件嚴,責任在呼叫端;寬,負擔在自己。判準是整體最簡單。這兩條規則該往哪邊移,是〈這件事歸誰〉的事;先看一個呼叫端**根本守不住**的前置條件。

## 檢查完,世界已經變了

`setPosition` 那張契約的前置條件是「有一家 id 是 `venueId` 的店家」。照 Meyer 的分工,這是呼叫端的義務:呼叫之前先確認它在。

SportRecorder 一開始就是這樣做的。編輯畫面在合併兩家店之前,先問一句「它還在嗎」,在了才寫。問題是 App 啟動時有另一個寫入者:`GluedVenueRepair`,它會在背景修好舊資料,必要時把一家店合併掉。[修掉這件事的 commit](https://github.com/Aidan79225/SportRecorder/commit/10d8567) 寫得很清楚:

> The repair at app start could commit its merge between them and the write, and VenueRepositoryImpl's error("venue ... is gone") then crashed the app from viewModelScope.

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 300" role="img" aria-label="上下兩條時間軸。上面是修之前:編輯畫面先問店家還在嗎,得到在;接著啟動時的修復在背景把這家店合併掉;然後編輯畫面寫入,店家已經不在,repository 丟出錯誤,App 當掉。上面標著:問和寫是兩次,中間可以插隊。下面是修之後:編輯畫面直接呼叫 edit 或 merge,repository 在同一個交易裡問還在嗎並寫入;修復的合併只能排在這個交易之前或之後;店家不在就回傳 null、什麼都不寫,畫面照常。" style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad4b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="16" y="22" fill="#e6e6e6" font-size="12" font-weight="bold">修之前:先問,再寫</text>
    <text x="624" y="22" fill="#fca5a5" font-size="9.5" text-anchor="end">問和寫是兩次,中間可以插隊</text>
    <text x="16" y="62" fill="#9aa4b2" font-size="9.5">編輯畫面</text>
    <text x="16" y="112" fill="#9aa4b2" font-size="9.5">啟動時的修復</text>
    <line x1="96" y1="58" x2="620" y2="58" stroke="#3a4154" stroke-width="1"/>
    <line x1="96" y1="108" x2="620" y2="108" stroke="#3a4154" stroke-width="1"/>
    <rect x="110" y="42" width="130" height="32" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="175" y="62" fill="#e6e6e6" font-size="10" text-anchor="middle">店家還在嗎?→ 在</text>
    <rect x="262" y="92" width="130" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.3"/>
    <text x="327" y="112" fill="#d6a45c" font-size="10" text-anchor="middle">把這家店合併掉</text>
    <rect x="414" y="42" width="90" height="32" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="459" y="62" fill="#e6e6e6" font-size="10" text-anchor="middle">寫入</text>
    <line x1="504" y1="58" x2="522" y2="58" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4b)"/>
    <rect x="526" y="42" width="94" height="32" rx="6" fill="#1f2330" stroke="#e05a7d" stroke-width="1.4"/>
    <text x="573" y="62" fill="#fca5a5" font-size="10" text-anchor="middle">店不在,當掉</text>
    <line x1="16" y1="146" x2="624" y2="146" stroke="#3a4154" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="16" y="174" fill="#e6e6e6" font-size="12" font-weight="bold">修之後:問和寫在同一個交易裡</text>
    <text x="624" y="174" fill="#54b890" font-size="9.5" text-anchor="end">插隊只能排在整段之前或之後</text>
    <text x="16" y="214" fill="#9aa4b2" font-size="9.5">編輯畫面</text>
    <text x="16" y="264" fill="#9aa4b2" font-size="9.5">啟動時的修復</text>
    <line x1="96" y1="210" x2="620" y2="210" stroke="#3a4154" stroke-width="1"/>
    <line x1="96" y1="260" x2="620" y2="260" stroke="#3a4154" stroke-width="1"/>
    <rect x="110" y="244" width="130" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.3"/>
    <text x="175" y="264" fill="#d6a45c" font-size="10" text-anchor="middle">把這家店合併掉</text>
    <rect x="262" y="190" width="242" height="40" rx="7" fill="#223528" stroke="#54b890" stroke-width="1.4"/>
    <text x="383" y="207" fill="#e6e6e6" font-size="10" text-anchor="middle">一個交易:還在嗎?在才寫</text>
    <text x="383" y="222" fill="#9aa4b2" font-size="9" text-anchor="middle">edit / merge</text>
    <line x1="504" y1="210" x2="522" y2="210" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4b)"/>
    <rect x="526" y="194" width="94" height="32" rx="6" fill="#1f2330" stroke="#54b890" stroke-width="1.4"/>
    <text x="573" y="214" fill="#e6e6e6" font-size="10" text-anchor="middle">回傳 null</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">呼叫端的檢查一離開交易就可能過期。同一件事搬進被呼叫端、跟寫入放在同一個交易裡,才是真的守住</figcaption>
</figure>

這叫 **check-then-act**:檢查和動作之間有一段空隙,別人可以在那段空隙裡改掉你剛檢查的東西。修法是把前置條件從呼叫端搬進被呼叫端——`edit` 和 `merge` 改成在同一個交易裡問「還在嗎」,不在就回傳 `null`、什麼都不寫。用 Meyer 的話說,這兩個操作從 demanding 換成了 tolerant。它不是忘了 Meyer 的原則;是有別人也在寫的時候,呼叫端**根本沒辦法**保證那個前置條件,義務只能交給唯一做得到的那一方。

同一個 commit 順手把編輯畫面裡那些事前檢查都刪了——守的人換了,舊的那份就不該留。這也是「守的人只能有一個」。

`GluedVenueRepair` 自己還留著一筆。修一家店要呼叫四次 repository:改名、補位置、合併、補地址——每一次是各自的交易。它的註解想得很細:地址查詢在任何寫入之前,改名之前再讀一次,所以使用者剛做的改動不會被蓋掉。可是四次之間沒有一個交易包住:如果 App 剛好在改名之後、合併之前被關掉,下次啟動時店名已經不黏了,修復就認不出它,那次合併也就不會再發生。債單上的寫法是「改成一個交易性的 repository 操作」。

並行下怎麼守住不變量,不在這篇的範圍。交易能保證什麼、保證不了什麼,在 [[ddia-transactions]] 與 [[sql-transactions]];把不變量寫在程式碼之前,在 [[rezero-inventory]];把它寫成每天跑一次的自我對帳,在 [[rezero-reconciliation]]。

## 三個「我以為」

| 我以為 | 其實 |
|---|---|
| 驗證就是到處加 if | 多一層檢查,就多一個「這條規則在這裡也有一份」。契約決定誰守,其他人可以放心不守 |
| 後置條件就是這個函式要做的步驟 | 是做完之後看得到的事實。Larman 要用過去式寫,就是要擋住「先查、再改、再存」這種寫法 |
| 不變量是資料庫的 constraint | 那是守法之一。「地址描述現在的位置」寫不成一個 `CHECK`,它是領域模型上的一句話,得有一個物件負責 |

還有一個容易混的:Larman 的操作契約寫在**整個系統**的操作上,是分析的產物;Meyer 的契約寫在**每一個類別**的方法上,是設計的產物。Larman 自己點明了這個差別(*In DBC, contracts are written for operations of fine-grained software class operations, not specifically the public operations of the overall "system."*)。同一個「契約」,兩個高度。

## 這件事歸誰

**這件事**:「店家的地址描述它現在的位置」這條不變量,誰負責守?

| 候選人 | 做法 | 後果 |
|---|---|---|
| 每一條改位置的路(現狀) | repository 的每個方法、DAO 的 SQL、兩份 fake 各寫一份 | 第四條改位置的路出現時,得有人記得再抄一份;`1271c0f` 已經示範過忘了會怎樣 |
| 資料庫 | 用 trigger:`lat`/`lng` 一變,`address` 就清空 | 一個地方守住,誰也繞不過去;可是「新地址是連結帶來的那個」trigger 不知道,規則被拆成兩半住在兩個地方,而兩份 fake 照樣要抄 |
| **店家自己** | `Venue` 有一個 `moveTo(位置, 地址)`,回傳搬家之後的店家;repository 只負責在一個交易裡讀出來、叫它、寫回去 | 規則只有一份,而且就在概念身上;fake 不用再懂規則。代價是現在那句 SQL 的 `WHERE` 要搬出來 |

**判給第三列。** 照上一篇的問法——這個資訊跟著誰變?地址跟著店家的位置變,規則就該住在店家身上。這也是 GRASP 叫 Information Expert 的那一條:有資訊的人負責。

第三列的代價要講清楚。現在 `VenueDao` 的 `setPosition` 是這樣一句 SQL:

```sql
UPDATE venue SET lat = :lat, lng = :lng, address = :address
WHERE id = :id AND (lat IS NOT :lat OR lng IS NOT :lng)
```

「同一個位置不算搬家」寫在 `WHERE` 裡,一句 SQL 原子地判斷完。搬到 `Venue` 身上之後,判斷變成「讀出來、在記憶體裡比、再寫回去」——又是一次 check-then-act。所以判決的後半句很重要:**repository 要在同一個交易裡讀、算、寫。** 這不是新發明,`edit` 和 `merge` 在 `10d8567` 之後就是這個樣子。規則歸 `Venue`,原子性歸 repository,一人守一件。

**證據**:債單上這一筆原文是「『地址跟著位置走』的規則散在 `VenueRepositoryImpl`、`VenueDao` SQL 與兩份 fake;應有單一歸屬(`Venue` 聚合或 `VenueAddress`)」。另一個同類的整理已經做過一次:`f6ac601` 把「地址去掉頭尾空白、空字串就是沒有」從五個地方收成一個 `VenueAddress.clean`,commit 訊息寫的理由是 *so the fakes cannot drift from the real rule*。這一筆還沒做;它跟上面的判決一樣,目前只是一個判決。

## 什麼時候別用

1. **不是每個操作都要寫契約。** Larman 的話已經引過了:看 use case 就懂的,不用寫。`touch`、`delete` 寫成四欄表格,只是在抄程式碼。
2. **系統的邊界上,要檢查的是輸入,不是前置條件。** 使用者打的字、貼進來的地圖連結、別台手機傳來的備份,都不是你的呼叫端,它們沒有簽過合約。這些地方的檢查是 [[ooad-use-case|use case 的 extension]]——「萬一連結讀不出來」——要有處理,也要告訴使用者為什麼。契約管的是系統**裡面**誰信任誰。
3. **跨很多列、又有很多人同時寫的規則,物件守不住。** 「同一個自訂斷食類型只能有一筆」牽涉整張表,一個物件看不到全部;兩個寫入者同時 `exists` 再 `add`,就可能兩個都成功。這種規則交給資料庫的唯一索引最便宜——這也是 [[ooad-domain-model|上一篇]]那個 `UNIQUE` 被拿掉時,真正在討論的事。
4. **別把每個前置條件都變成例外。** demanding 和 tolerant 沒有哪個比較正確。`edit` 回傳 `null` 是因為呼叫端真的守不住;換成一個呼叫端守得住的條件,讓它丟例外、讓錯的呼叫早點炸,通常比默默回傳 `null` 好查。

## 反思

### 註解寫得出來,就是契約

這個 repo 裡最像契約的東西,不是任何框架,是註解。`VenueRepository` 每個方法上面那段英文,幾乎都是一份後置條件:做完之後什麼是真的、什麼沒被寫、什麼情況回傳 `null`。2026 年這些程式碼是照著 spec 由 AI 實作的,寫 spec 和驗收的方式在 [[ai-spec-craft]];從這篇的角度看,那些註解是同一件事的另一面——**能用一段話講清楚「之後的世界」,才有東西可以驗收。**

但註解也暴露了問題:同一條不變量,在兩份註解裡各寫一次。能寫兩次,通常就表示沒有一個地方是它的家。

### 兩分鐘的那個 commit

`1271c0f` 的修法只有幾行,真正的訊息在時間上:加規則和漏規則發生在同一批改動裡,靠合併前的檢查抓回來。這一次抓到了。下一條改位置的路——例如從照片的拍攝地點替店家定位——寫的人知不知道要清地址,取決於他有沒有讀到六個地方裡的其中一個。

Review 抓得到漏掉的那一份;結構才能讓那一份根本不需要存在。這兩件事不互相取代,可是只有後者不需要每次都運氣好。

### 下一個改動該去哪裡

回到主軸——好的物件設計,是讓下一個改動有一個明顯該去的地方。不變量問的是同一件事的反面:**下一個改動,有沒有一個不得不經過的地方?** 規則住在 `Venue` 身上,新的路只能叫 `moveTo`,就算寫的人沒聽過這條規則,也繞不過它。

收一句這篇的判斷:**驗證不是加 if 的數量,是決定誰守。寫下操作之後的世界,找出哪一句話每條路都得成立,然後讓它只住在一個地方。**
