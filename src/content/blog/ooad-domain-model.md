---
title: "領域模型不是資料表,也不是類別圖"
date: 2026-11-30
category: tech
description: "「店家」該是餐點上的一個字串欄位,還是一個自己的概念?這一題不是在選資料表,是在做領域模型。拿 SportRecorder 的一份 spec 講清楚三張長得很像的圖——領域模型、資料模型、軟體類別——各自在回答什麼;以及一句「店名就是店家」的假設,十三天後怎麼讓資料表、比對規則和備份格式一起付錢。"
tags:
  - ooad
  - domain-modeling
  - kotlin
series: "OOAD 我以為我懂"
seriesOrder: 3
comments: true
draft: false
---
[[ooad-use-case|上一篇]]用 use case 列出「有哪些事要判」。那些句子裡一直出現幾個名詞:餐點、店家、位置。這篇問的是更前面的一題:**這些名詞各是什麼——哪些是一個概念,哪些只是別人身上的一個欄位?**

SportRecorder 在 2026 年 10 月遇過一次很乾淨的版本。當時一筆餐點存的是時間、座標、備註和照片;「在哪裡吃的」只能寫進備註,所以每次都要重打,也沒辦法統計。要補上「店家」,有兩個做法:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 290" role="img" aria-label="兩個候選設計的對照。左邊是候選一:店家是餐點上的一個字串。三筆餐點各自帶著一個字串欄位,內容都是打錯的「麥當老」;要改這個錯字,每一筆各改一次,而且店的位置沒有地方放。右邊是候選二:店家是一個自己的概念。同樣三筆餐點,各用一條線指向同一個店家;店家自己有名字、位置和地址。名字改一次,每一筆跟著變;位置可以事後修正。" style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad3a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="158" y="24" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">候選一:餐點上的一個字串</text>
    <rect x="16" y="38" width="284" height="214" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="32" y="54" width="252" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="46" y="75" fill="#e6e6e6" font-size="10.5" font-weight="bold">餐點</text>
    <text x="270" y="75" fill="#9aa4b2" font-size="9.5" text-anchor="end">11/03 12:10</text>
    <text x="46" y="94" fill="#d6a45c" font-size="10">店家 = "麥當老"</text>
    <rect x="32" y="118" width="252" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="46" y="139" fill="#e6e6e6" font-size="10.5" font-weight="bold">餐點</text>
    <text x="270" y="139" fill="#9aa4b2" font-size="9.5" text-anchor="end">11/09 18:40</text>
    <text x="46" y="158" fill="#d6a45c" font-size="10">店家 = "麥當老"</text>
    <rect x="32" y="182" width="252" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="46" y="203" fill="#e6e6e6" font-size="10.5" font-weight="bold">餐點</text>
    <text x="270" y="203" fill="#9aa4b2" font-size="9.5" text-anchor="end">11/15 12:05</text>
    <text x="46" y="222" fill="#d6a45c" font-size="10">店家 = "麥當老"</text>
    <text x="158" y="272" fill="#9aa4b2" font-size="9.5" text-anchor="middle">改一個錯字:每一筆各改一次;店的位置沒地方放</text>
    <text x="482" y="24" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">候選二:店家是一個概念</text>
    <rect x="340" y="38" width="284" height="214" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="356" y="54" width="112" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="412" y="75" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">餐點</text>
    <text x="412" y="94" fill="#9aa4b2" font-size="9.5" text-anchor="middle">11/03 12:10</text>
    <rect x="356" y="118" width="112" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="412" y="139" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">餐點</text>
    <text x="412" y="158" fill="#9aa4b2" font-size="9.5" text-anchor="middle">11/09 18:40</text>
    <rect x="356" y="182" width="112" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="412" y="203" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">餐點</text>
    <text x="412" y="222" fill="#9aa4b2" font-size="9.5" text-anchor="middle">11/15 12:05</text>
    <line x1="468" y1="80" x2="500" y2="122" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3a)"/>
    <line x1="468" y1="144" x2="500" y2="144" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3a)"/>
    <line x1="468" y1="208" x2="500" y2="166" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3a)"/>
    <rect x="504" y="92" width="104" height="104" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.8"/>
    <text x="556" y="114" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">店家</text>
    <text x="556" y="136" fill="#d6a45c" font-size="10" text-anchor="middle">名字:麥當勞</text>
    <text x="556" y="156" fill="#9aa4b2" font-size="9.5" text-anchor="middle">位置</text>
    <text x="556" y="176" fill="#9aa4b2" font-size="9.5" text-anchor="middle">地址</text>
    <text x="482" y="272" fill="#9aa4b2" font-size="9.5" text-anchor="middle">改一次,每一筆跟著變;位置可以事後修正</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">同一個需求的兩個做法。左邊便宜:多一個欄位就做完了。右邊貴:多一個概念,連帶多一張表、一次 migration、一份備份格式</figcaption>
</figure>

[那份 spec](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/docs/superpowers/specs/2026-10-05-venue-design.md) 把這個岔路口寫得很誠實:便宜的那個做得出挑選器、地圖上也顯示得出店名,而且**它才是被建議的方案**(*was recommended*)。選右邊的是我。spec 記下的理由有三條:改名會傳播到每一筆舊紀錄;店家有自己的位置,可以事後修正;之後要從 Google 地圖連結讀座標,得有地方放。代價也寫了,一次付清:一張新的表、一次 migration、一個 DAO、repository 多出來的介面,還有備份的格式。

我自己的理由短得多:店家實際上就是實體,它有很多附帶資訊。

這個決定看起來像在選資料表的設計。其實不是——它在回答「問題裡有哪些概念」,而這件事有個名字,叫**領域模型**(domain model)。

## 屬性,還是另一個概念

Craig Larman 在 *Applying UML and Patterns*(第三版第九章)給領域模型的定義是:把一個領域裡的概念類別(conceptual class)畫出來——*a visual representation of conceptual classes or real-situation objects in a domain*。概念類別就是一個想法、一件東西、一個物件;它是**問題那一邊**的東西,還不是程式。

「這是屬性,還是另一個概念」是做領域模型時最常卡住的一題。Larman 的判準只有一句:

> If we do not think of some conceptual class X as a number or text in the real world, X is probably a conceptual class, not an attribute.

在真實世界裡,你不會把它想成一個數字或一段文字的,多半就是一個概念。他舉的例子剛好就是店——沒有人把一家店當成一段文字,它是一個組織,也是一個佔了空間的東西。

「有很多附帶資訊」是同一個判準的另一種講法:一段文字不會有自己的位置、自己的地址,也不會搬家。拿這個判準去掃餐點身上的其他東西:

| 餐點身上的 | 真實世界裡是 | 判給 |
|---|---|---|
| 時間 | 一個時間點 | 屬性 |
| 備註 | 一段文字 | 屬性 |
| 用餐時長 | 一個數字 | 屬性 |
| 店家 | 一個有名字、有位置、會搬家的地方 | **另一個概念** |

還有一個實用的問法,這篇後面會一直用到:**這個資訊跟著誰變?** 店的位置修正了,該變的不是哪一筆餐點,是那家店——所以它是店家的,不是餐點的。

## 三張長得很像的圖

領域模型最容易被誤會的地方,是它畫出來跟另外兩張圖幾乎一樣:都是幾個框、幾條線。同一小塊「餐點與店家」,三張都畫出來:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 336" role="img" aria-label="同一小塊「餐點與店家」的三張圖,由左到右三欄。第一欄是領域模型,回答問題裡有什麼概念:上面一個框是餐點,寫著人當時在哪;下面一個框是店家,寫著店在哪;中間的箭頭寫著食物來自。沒有型別,沒有 id。第二欄是資料模型,回答怎麼存:上面是資料表 eat_time,欄位有 id、time、lat、lng、note、venue_id;下面是資料表 venue,欄位有 id、name、lat、lng、address;中間的箭頭寫著外鍵。第三欄是軟體類別,回答程式裡長怎樣:上面是 EatRecord,有 location 型別是 GeoPoint 可空、venue 型別是 Venue 可空;下面是 Venue,有 name 和 position;中間的箭頭寫著物件參考。最下面一列是同一句話「這一餐的食物來自這家店」在三張圖上的樣子:在領域模型是一條有名字的關聯,在資料模型是一個整數 venue_id,在軟體類別是一個物件參考 venue。" style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad3b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="114" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">領域模型</text>
    <text x="114" y="40" fill="#9aa4b2" font-size="9.5" text-anchor="middle">問題裡有什麼概念?</text>
    <rect x="16" y="52" width="196" height="212" rx="10" fill="#1f2330" stroke="#4f6df5" stroke-width="1.6"/>
    <rect x="40" y="68" width="148" height="60" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="114" y="92" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">餐點</text>
    <text x="114" y="112" fill="#9aa4b2" font-size="9.5" text-anchor="middle">人當時在哪</text>
    <line x1="114" y1="128" x2="114" y2="184" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3b)"/>
    <text x="122" y="160" fill="#d6a45c" font-size="10">食物來自</text>
    <rect x="40" y="188" width="148" height="60" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="114" y="212" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">店家</text>
    <text x="114" y="232" fill="#9aa4b2" font-size="9.5" text-anchor="middle">店在哪</text>
    <text x="320" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">資料模型</text>
    <text x="320" y="40" fill="#9aa4b2" font-size="9.5" text-anchor="middle">怎麼存?</text>
    <rect x="222" y="52" width="196" height="212" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="246" y="68" width="148" height="76" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="320" y="87" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">eat_time</text>
    <text x="320" y="105" fill="#9aa4b2" font-size="9.5" text-anchor="middle">id, time, lat, lng, note</text>
    <text x="320" y="124" fill="#d6a45c" font-size="10" text-anchor="middle">venue_id</text>
    <line x1="320" y1="144" x2="320" y2="184" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3b)"/>
    <text x="328" y="168" fill="#9aa4b2" font-size="9.5">外鍵</text>
    <rect x="246" y="188" width="148" height="60" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="320" y="210" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">venue</text>
    <text x="320" y="230" fill="#9aa4b2" font-size="9.5" text-anchor="middle">id, name, lat, lng, address</text>
    <text x="526" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">軟體類別</text>
    <text x="526" y="40" fill="#9aa4b2" font-size="9.5" text-anchor="middle">程式裡長怎樣?</text>
    <rect x="428" y="52" width="196" height="212" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="452" y="68" width="148" height="76" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="526" y="87" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">EatRecord</text>
    <text x="526" y="105" fill="#9aa4b2" font-size="9.5" text-anchor="middle">location: GeoPoint?</text>
    <text x="526" y="124" fill="#d6a45c" font-size="10" text-anchor="middle">venue: Venue?</text>
    <line x1="526" y1="144" x2="526" y2="184" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3b)"/>
    <text x="534" y="168" fill="#9aa4b2" font-size="9.5">物件參考</text>
    <rect x="452" y="188" width="148" height="60" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="526" y="210" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">Venue</text>
    <text x="526" y="230" fill="#9aa4b2" font-size="9.5" text-anchor="middle">name, position: GeoPoint?</text>
    <text x="320" y="288" fill="#e6e6e6" font-size="10.5" text-anchor="middle">「這一餐的食物來自這家店」在三張圖上是:</text>
    <text x="114" y="312" fill="#d6a45c" font-size="10.5" text-anchor="middle" font-weight="bold">一條有名字的關聯</text>
    <text x="320" y="312" fill="#d6a45c" font-size="10.5" text-anchor="middle" font-weight="bold">一個整數</text>
    <text x="526" y="312" fill="#d6a45c" font-size="10.5" text-anchor="middle" font-weight="bold">一個物件參考</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">三張圖都是兩個框一條線,回答的問題卻不一樣。左邊那張沒有型別、沒有 id,也沒有方法——它畫的還不是軟體</figcaption>
</figure>

| | 回答的問題 | 上面不該有的東西 |
|---|---|---|
| **領域模型** | 問題裡有哪些概念、彼此什麼關係 | 型別、id、方法、資料表、畫面 |
| **資料模型** | 這些東西怎麼存、怎麼查 | 行為 |
| **軟體類別** | 程式裡的型別長怎樣、誰拿得到誰 | — |

Larman 對第一張講得很硬:領域模型畫的是真實情境裡的概念,*not of software objects*;視窗、資料庫這種軟體的東西不該出現在上面,責任和方法也不該。對第二張同樣直接——*A domain model is not a data model*:資料模型照定義畫的是要存起來的資料,所以「需求沒說要記住它的什麼」可以是資料模型不收一張表的理由,卻不是領域模型不收一個概念的理由。

這三張在 SportRecorder 裡是三組真的程式,中間有人負責翻譯。[翻譯的那一段](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/shared/src/commonMain/kotlin/com/crazystudio/sportrecorder/data/mapper/EatRecordMappers.kt)很短:

```kotlin
// EatRecordMappers.kt
fun EatRecord.toEntity(id: Int = this.id): EatTime = EatTime(
    id = id,
    time = time,
    lat = location?.lat,
    lng = location?.lng,
    note = note,
    venueId = venue?.id,
    durationMinutes = durationMinutes,
    tasteRating = tasteRating,
)
```

每個等號的右邊是軟體類別的講法(一個位置、一家店),左邊是資料表的講法(兩個數字、一個整數)。其實還有第四個樣子:備份檔。還原的時候 Room 會重新發 id,所以備份裡的餐點不帶 `venue_id`,帶的是店名和一把只在那份備份裡有效的 key。**同一條關聯,三種存法;沒變的只有左邊那張圖上的那句話。**

2021 年的版本沒有這一段翻譯,因為只有一個 class:

```kotlin
// FoodRecord.kt,2021 年 8 月(commit 41611d0,節錄)
@Entity(tableName = FoodRecord.tableName)
data class FoodRecord(
    @PrimaryKey(autoGenerate = true) @ColumnInfo(name = "id") val id: Int = 0,
    @ColumnInfo(name = "eat_time_id") val eatTimeId: Int,
    @ColumnInfo(name = "name") val name: String,
    @ColumnInfo(name = "carbohydrate") val carbohydrate: Float,
    @ColumnInfo(name = "protein") val protein: Float,
    @ColumnInfo(name = "fat") val fat: Float,
) {
    fun getCalories(): Float {
        return carbohydrate * 4.0f + protein * 4.0f + fat * 9.0f
    }
}
```

資料表的一列、領域裡的「食物」、畫面拿去顯示的東西,是同一個 class——三張圖疊成一張。當時這樣完全夠用。疊在一起的帳單是後來才寄到的:2026 年 6 月導入分層的那份 spec,開頭列的現況就是 Room 的 `@Entity` 直接漏進畫面的狀態,資料表一改,畫面跟著動。隔天(`773ddb1`)才有了 `EatRecord`,跟資料表的 `EatTime` 分開。

## 模型是改出來的

把這支 App 五年來「有哪些概念」排成一張表:

| 時間 | 模型變了什麼 | 證據 |
|---|---|---|
| 2021-03 | **餐點**就是一個時間點 | `EatTime(id, time)` |
| 2021-08 | 多了**食物**:名字與三大營養素,會算熱量 | `41611d0` |
| 2026-06-10 | 食物這個概念**拿掉**;餐點多了照片與位置 | `c039c71` |
| 2026-10-05 | **店家**從備註裡的一段文字,變成一個概念;店名不能重複 | `751961d`、`3f79efc` |
| 2026-10-18 | 同名可以是兩家店;店家多了地址 | `f8297d2` |
| 2026-11-07 | 餐點有了用餐時長 | `ac68cf3` |

有加、有刪、有改。其中最值得看的是 10 月的那兩列,因為它們中間只隔了十三天。

第一版的店家,資料表上寫著 `name TEXT NOT NULL UNIQUE`。這一行看起來是資料模型的細節,其實是領域模型裡的一句話:**店名就是店家**——同名的就是同一家。它是一個關於真實世界的主張。

然後真實世界的資料進來了。[十三天後的 spec](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/docs/superpowers/specs/2026-10-18-venue-branches-design.md) 開頭就寫:連鎖店同名,卻是不同的店,兩家「麥當勞」是兩個地方。那句話錯了。改掉它的帳單:

- **資料表**:拿掉店名的唯一索引,多一個地址欄位,一次 migration(`f8297d2`,13 個檔)。
- **比對規則**:所有「找那家叫 X 的店」的地方,現在都得講清楚是哪一家——[[ooad-use-case|上一篇]]那個「是另一家分店嗎」的三選一對話框,就是從這裡來的。
- **備份格式**:第一版的 spec 專門花了一節論證備份的 schema 版號**不用**動。十三天後它還是動了(`8ad3b80`),因為備份原本靠店名把餐點接回店家,而店名不再分得出兩家店。

三個地方的修改,沒有一個是「程式寫錯」。錯的是模型上的一句話,而資料表、規則和檔案格式都是照著那句話長出來的。**領域模型在最上游,所以它錯的時候,下游一起付。**

Larman 的說法是做領域模型要像畫地圖的人:用當地人本來就在用的名字、不相干的不畫、**不在那裡的東西不要加上去**。「店名不重複」就是一個不在那裡的東西。

## 三個「我以為」

| 我以為領域模型是 | 其實 |
|---|---|
| 資料表的設計(ER 圖) | 資料模型回答「怎麼存」。先開資料表、再讓 ORM 長出 class,做的是資料模型——「問題裡有什麼」那一題還沒有人回答。正規化、關聯式還是文件式,是[[ddia-data-models|另一門功課]] |
| 把需求裡的名詞圈起來,一個名詞一個 class | Larman 把找名詞列為方法之一,緊接著就警告:*a mechanical noun-to-class mapping isn't possible*。「位置」是一個名詞,卻是兩件事(下一節);「食物」是名詞,有過 class,後來整個拿掉了 |
| 設計階段的類別圖,先畫好再照著寫 | 它是分析的產物,上面沒有方法。它也不是畫一次就定——上面那張表六列,每一列都是後來才知道的事 |

第二列的反面也成立:不是每個概念都會變成一個 class,也不是每個 class 都是一個概念。`EatRecordMappers`、`VenueDao` 在問題裡根本不存在,它們是為了把三張圖接起來才造出來的。

## 叫什麼:一個概念的三個地層

[[ooad-intro|第一篇]]的三個問題,這篇練的還是**叫什麼**。Larman 對領域模型的期待是壓低表徵落差(*low representational gap*):軟體類別的名字照著領域模型取,讀程式的人才不用一路翻譯。

`Venue` 做到了——spec 的標題就是「店家 · Venue」,App 裡叫店家,程式裡叫 `Venue`,資料表叫 `venue`。「餐點」就沒有這麼整齊。同一個概念,在 `master` 上有三個名字:

| 名字 | 哪一年的 | 現在在哪 |
|---|---|---|
| `EatTime` | 2021 | 資料表 `eat_time`、Room 的 entity、`EatTimeEditorViewModel`(檔名帶這個字的有 6 個) |
| `EatRecord` | 2026-06 | domain 的 class、repository、use case(8 個) |
| `Meal` | 2026-10 起 | `QuickRecordMealUseCase`、`MealDuration`、備份檔的 `BackupMeal`(2 個檔名,加上備份) |

三個名字是三個地層。`EatTime` 在 2021 年是**對的**:那時候一餐真的就只是一個時間點。後來它長出了位置、照片、店家、時長,名字沒有跟上;而使用者看到的字一直都是「一餐」「餐點」,所以最近加的東西自然都叫 `Meal`。

哪一層的名字最難改,看它的名字寫進了哪裡。class 改名是一次重構;`CreateEatTime*` 改成 `EatTimeEditor*` 那次(`c14a301`)動了 5 個檔。資料表的名字寫進了每一支已經裝在別人手機上的資料庫,備份檔的欄位名寫進了每一份已經存在雲端的備份。所以表徵落差要壓,先壓 domain 那一層——它最便宜,也是每天讀程式的人最常看到的一層。

最外面的那個名字也一樣:這支 App 叫 SportRecorder,裡面沒有運動。把使用者看得到的名字換掉的那個 [PR](https://github.com/Aidan79225/SportRecorder/pull/87) 還開著,它的說明特別寫了不動的東西:`applicationId`、package、儲存的檔名——理由就是上面那一段。

## 這件事歸誰

**這件事**:選了店家之後,餐點上原本那組座標怎麼辦?它們看起來是同一個東西——都是一組經緯度,都在講「這一餐在哪」。

| 候選人 | 做法 | 後果 |
|---|---|---|
| 餐點(只留一份) | 選了店家,就用店家的座標蓋掉餐點的 | 外帶回家吃的那一餐,「我當時在家」這件事不見了,而且事後補不回來 |
| 店家(只留一份) | 座標全部歸店家,餐點不再自己記 | 沒選店家的餐點——在家煮的——從地圖上消失 |
| **各有各的** | 餐點記「人當時在哪」,店家記「食物從哪來」 | 兩組座標、兩個名字,得有人守住它們不被合併 |

第一列不是假想的,它是那份 spec 的前一版草稿。

**判給第三列。** spec 這一節的標題就是判決:*Two different facts, not two copies of one*。外帶回家吃是「在家+那家餐廳」,兩個都是真的,誰也不蓋掉誰。它們連什麼時候能修正都不一樣:人在哪只有當下抓得到,沒抓到就沒了;店在哪隨時可以改,而且一改,以前的每一筆都跟著對。

**證據**:`EatRecord.location` 與 `Venue.position` 是兩個欄位、兩個名字;[`Venue` 的註解](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/shared/src/commonMain/kotlin/com/crazystudio/sportrecorder/domain/model/Venue.kt)第二段直接寫 *A venue is NOT where the user was*;地圖那一頁的規則是「有店家而且店家有位置,就畫店家;其餘的畫餐點自己的點」,所以沒有任何一筆從地圖上消失。

這一題要是從資料表看過去,答案很容易是錯的:兩組 `lat`/`lng`,型別一樣、常常連值都一樣,看起來就是該正規化掉的重複。**重不重複,資料表上看不出來;要回到領域模型問:它們是同一個事實嗎?** 判準還是那一句——看它跟著誰變。人走了,餐點的位置不會變;店搬了,店家的位置要變。

同一題,後端有一個我到現在還覺得可惜的版本。[[rezero-fulfillment|直播代購那套系統]]把運送資訊掛在訂單上,可是貨會拆開先出,也會跨好幾張訂單併成一箱——運送資訊跟著變的是單品項,不是訂單。那一篇的重來版做的第一件事,就是把履約單位下放到 order item。掛錯概念的資訊,每一個例外都要用特殊邏輯去補。

## 什麼時候別用

1. **它真的就是一段文字的時候。** 那個被建議的字串欄位不是壞建議。備註到今天還是一個字串,用餐時長是一個數字——它們沒有附帶資訊,不會被改名,也沒有人想回頭照它統計。把每個欄位都升成概念,付的是下面第三條的錢,買不到東西。
2. **概念只有一兩個、而且都在一個人腦袋裡的時候。** 2021 年的 `EatTime(id, time)` 沒有什麼好建模的:資料表就是模型,這沒有錯。訊號是後來才出現的——同一個詞開始指兩件事,或者同一件事有了兩個名字。
3. **別忘了三張圖分開是要付錢的。** 「餐點有用餐時長」這一個屬性,那個 commit(`ac68cf3`)動了 12 個檔:domain 的 class、資料表的 entity、mapper、migration、schema、備份,還有測試。三張圖疊成一張的系統,這只要改一個地方——系統夠小的時候,疊著才是對的。
4. **別想一次畫完。** 這一輪的 use case 用得到的概念才畫。上面那張演進表就是理由——十月五日那天再怎麼認真想,也畫不出十月十八日才知道的事。

## 反思

### 被建議的是便宜的那個

回頭看那份 spec,最有意思的不是我選了哪一個,是它記下了「被建議的是另一個」。

便宜的方案在它看得到的範圍裡是對的:需求寫的是「記下在哪吃的、不要每次重打」,一個字串欄位加一個挑選器就做得到。它看不到的是需求沒有寫的那一半——店家有很多附帶資訊。這句話不在任何一份文件裡,它是一個關於真實世界的判斷。

class 怎麼寫、migration 怎麼下,現在都可以交出去;「問題裡有哪些概念」交不出去,因為答案不在 repo 裡。而且這一題答錯,後面每一步做得再工整,都是照著錯的那句話在蓋——「店名就是店家」那十三天就是一個小型的示範。

### 最後悔的那一筆,是掛錯了概念

直播代購那套系統裡,我覺得設計得更不好的地方不是哪一段程式,是運送資訊沒有做到每個單品項。商品其實有可能拆單運送——這部分先到了就先送;客人也可能結了很多張訂單,其中某些品項包在一起整箱寄。所以運送資訊應該是跟著 order item 的。

這種錯有個特徵:當下完全看不出來。訂單配齊了才出貨、一張訂單一箱,在這個前提下把運送資訊掛在訂單上,程式又短又對。它是在前提鬆動之後才開始貴的——而那時候資料表、API 和營運的習慣,都已經照著那個形狀長好了。

### 多一層一模一樣的東西

`EatRecord` 和 `EatTime` 放在一起看,欄位幾乎一樣。以前我在 review 擋過一個長得很像的 PR,理由是多一層一模一樣的東西實在多此一舉([[btl-7|那段經過寫在這裡]]);今天看到那個 PR,應該就不會擋了。這筆帳怎麼重算,留給這個系列後面講「什麼時候別用物件導向」的那一篇。

回到主軸——好的物件設計,是讓下一個改動有一個明顯該去的地方。領域模型給的是那些「地方」的名單:有店家這個概念,「店的地址」才有地方去;沒有的話,它只能擠進餐點,或者擠進備註。

收一句這篇的判斷:**資料表回答怎麼存,類別回答怎麼寫;問題裡到底有什麼,要先有人回答——而且那個答案會改。**
