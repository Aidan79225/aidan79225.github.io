---
title: "風險不是「會不會出事」,是「誰決定接受它」"
date: 2027-01-03
category: tech
description: "資產、威脅、弱點湊在一起才叫風險,處置只有四種:避免、降低、轉移、接受。還有一種假的——什麼都沒做,然後把它叫做接受。這篇用直播電商的惡意下單走完四種處置,再講機率估不準的時候,算式還剩什麼用。"
tags:
  - cissp
  - security
  - book-notes
  - risk
series: "CISSP 讀書筆記"
seriesOrder: 2
comments: true
draft: true
---
「這樣會不會有風險?」

會議上有人這樣問,答案永遠是「會」。然後大家點點頭,下一題。三個月後真的出事了,回頭翻紀錄,那次會議確實有人提過;至於後來決定怎麼辦,沒有人記得,因為當時根本沒有決定。

[[cissp-intro|上一篇]]說資安是一連串決定:要不要擋、擋到哪裡、誰來承擔。這篇講的是做這種決定的方法。先把結論放前面:

**沒處理,不等於接受。接受要有人簽名。**

## 四個詞,先分開

日常講話時,「威脅」「弱點」「風險」常常混著用。拆開之後,它們各有各的工作:

- **資產(asset)**:壞了會痛的東西。資料、系統、商譽都算。
- **威脅(threat)**:可能讓它壞掉的人或事。外面的攻擊者、手滑的同事、淹水的機房。
- **弱點(vulnerability)**:讓威脅進得來的那道縫。沒修補的套件、沒人回收的帳號、沒有人看的日誌。
- **風險(risk)**:上面三個湊在一起之後,**發生的機率,和發生時有多痛**。

三個缺一個,就沒有風險。有弱點,但沒有東西可以偷,不用急。有人虎視眈眈,但沒有縫,也先不用急。

這件事的實際用處在看弱點掃描報告的時候。報告列出來的是**弱點**,不是風險。同樣標「嚴重」的兩個洞,一個在對外的付款服務上,一個在只有內網連得到、裡面沒有資料的測試機上,它們的風險差很遠。照著嚴重度從上往下修,等於把排序交給一個不知道你有什麼資產的工具。

四個詞裡,你能動的通常是弱點。攻擊者要不要來,你管不著;資產是生意的本體,多半也不能丟。所以大部分的控制,做的都是把縫補小。

## 四種處置,和一種假裝

看清楚風險之後,能做的事只有四種:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="-18 0 516 566" role="img" aria-label="風險處置的流程圖。資產、威脅、弱點三者合在一起成為風險,也就是機率乘衝擊。風險往下有三種處置:避免,不做那件事;降低,加上控制;轉移,保險或合約。降低和轉移之後都會留下剩餘風險。右側有一條虛線,什麼都不做,從風險直接掉到剩餘風險,一點都沒有變小。剩餘風險往下要過一個問題:有權的人簽名了嗎?有,才叫接受,要寫下誰、為什麼、到哪一天;沒有,就是沒人管,出事那天才有人發現。接受之後有一條線從左側回到風險:到期或情況變了,重看一次。" style="width:100%;max-width:580px;height:auto;margin:0 auto;">
    <defs><marker id="cissp2a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker><marker id="cissp2b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#e05a7d"/></marker><marker id="cissp2c" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#54b890"/></marker></defs>
    <rect x="40" y="10" width="124" height="62" rx="7" fill="#1f2330" stroke="#9aa4b2" stroke-width="1.2"/>
    <text x="102" y="36" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">資產</text>
    <text x="102" y="58" fill="#9aa4b2" font-size="12" text-anchor="middle">壞了會痛</text>
    <rect x="178" y="10" width="124" height="62" rx="7" fill="#1f2330" stroke="#9aa4b2" stroke-width="1.2"/>
    <text x="240" y="36" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">威脅</text>
    <text x="240" y="58" fill="#9aa4b2" font-size="12" text-anchor="middle">誰會弄壞它</text>
    <rect x="316" y="10" width="124" height="62" rx="7" fill="#1f2330" stroke="#9aa4b2" stroke-width="1.2"/>
    <text x="378" y="36" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">弱點</text>
    <text x="378" y="58" fill="#9aa4b2" font-size="12" text-anchor="middle">從哪道縫進來</text>
    <path d="M102,72 V88 H378 V72" fill="none" stroke="#9aa4b2" stroke-width="1.5"/>
    <line x1="240" y1="72" x2="240" y2="106" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2a)"/>
    <rect x="150" y="110" width="180" height="54" rx="8" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.6"/>
    <text x="240" y="133" fill="#d6a45c" font-size="15" text-anchor="middle" font-weight="bold">風險</text>
    <text x="240" y="153" fill="#9aa4b2" font-size="12" text-anchor="middle">機率 × 衝擊</text>
    <path d="M240,164 V182 M102,182 H378" fill="none" stroke="#9aa4b2" stroke-width="1.5"/>
    <line x1="102" y1="182" x2="102" y2="200" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2a)"/>
    <line x1="240" y1="182" x2="240" y2="200" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2a)"/>
    <line x1="378" y1="182" x2="378" y2="200" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2a)"/>
    <rect x="40" y="204" width="124" height="66" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="102" y="231" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">避免</text>
    <text x="102" y="254" fill="#9aa4b2" font-size="12" text-anchor="middle">不做那件事</text>
    <rect x="178" y="204" width="124" height="66" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="240" y="231" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">降低</text>
    <text x="240" y="254" fill="#9aa4b2" font-size="12" text-anchor="middle">加上控制</text>
    <rect x="316" y="204" width="124" height="66" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="378" y="231" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">轉移</text>
    <text x="378" y="254" fill="#9aa4b2" font-size="12" text-anchor="middle">保險、合約</text>
    <path d="M378,270 V288 H240" fill="none" stroke="#9aa4b2" stroke-width="1.5"/>
    <line x1="240" y1="270" x2="240" y2="308" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2a)"/>
    <rect x="150" y="312" width="180" height="54" rx="8" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.6"/>
    <text x="240" y="335" fill="#d6a45c" font-size="15" text-anchor="middle" font-weight="bold">剩餘風險</text>
    <text x="240" y="355" fill="#9aa4b2" font-size="12" text-anchor="middle">擋過之後還剩的</text>
    <path d="M330,137 H460 V339 H337" fill="none" stroke="#e05a7d" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#cissp2b)"/>
    <text x="474" y="238" fill="#e05a7d" font-size="12.5" text-anchor="middle" transform="rotate(90 474 238)">什麼都不做,一點都沒變小</text>
    <line x1="240" y1="366" x2="240" y2="388" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2a)"/>
    <rect x="100" y="392" width="280" height="46" rx="23" fill="#262b3a" stroke="#e6e6e6" stroke-width="1.4"/>
    <text x="240" y="420" fill="#e6e6e6" font-size="14.5" text-anchor="middle" font-weight="bold">有權的人簽名了嗎?</text>
    <line x1="134" y1="438" x2="134" y2="474" stroke="#54b890" stroke-width="1.6" marker-end="url(#cissp2c)"/>
    <text x="146" y="461" fill="#54b890" font-size="12.5">有</text>
    <line x1="346" y1="438" x2="346" y2="474" stroke="#e05a7d" stroke-width="1.6" marker-end="url(#cissp2b)"/>
    <text x="358" y="461" fill="#e05a7d" font-size="12.5">沒有</text>
    <rect x="40" y="478" width="188" height="70" rx="8" fill="#2e4a40" stroke="#54b890" stroke-width="1.6"/>
    <text x="134" y="506" fill="#e6e6e6" font-size="14.5" text-anchor="middle" font-weight="bold">接受</text>
    <text x="134" y="530" fill="#b8c0d0" font-size="12" text-anchor="middle">誰、為什麼、到哪一天</text>
    <rect x="252" y="478" width="188" height="70" rx="8" fill="#331f22" stroke="#e05a7d" stroke-width="1.6" stroke-dasharray="5 4"/>
    <text x="346" y="506" fill="#e6e6e6" font-size="14.5" text-anchor="middle" font-weight="bold">沒人管</text>
    <text x="346" y="530" fill="#b8c0d0" font-size="12" text-anchor="middle">出事那天才有人發現</text>
    <path d="M40,513 H16 V137 H143" fill="none" stroke="#54b890" stroke-width="1.5" marker-end="url(#cissp2c)"/>
    <text x="2" y="325" fill="#54b890" font-size="12.5" text-anchor="middle" transform="rotate(-90 2 325)">到期或情況變了,重看一次</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">「接受」和「沒人管」在系統上看起來一模一樣,都是沒有再多做什麼。差別只在有沒有人簽名</figcaption>
</figure>

- **避免(avoid)**:不做那件會帶來風險的事。不存信用卡號,就不會外洩信用卡號。代價是那個功能也沒了。
- **降低(mitigate)**:加上控制,讓它比較不會發生,或發生時比較不痛。工程師最熟的一種,也最容易當成唯一的一種。
- **轉移(transfer)**:讓別人分擔損失,像是買保險、把條件寫進合約。
- **接受(accept)**:知道它在、知道有多痛,決定不再做更多。

轉移有個陷阱:**搬得走的是錢,搬不走的是責任。** 保險會賠修復的費用,客戶不會因此去找保險公司抱怨。我在[[ai-responsibility-premium|責任的保費]]寫過同一條線:賠錢可以外包,擔當不行。

降低也不會降到零。擋過之後還剩下的那一段叫**剩餘風險(residual risk)**,而它的下一步還是接受。所以圖上的路幾乎都會走到那個問題:簽名了嗎?連避免也要有人拍板,因為砍功能是有代價的。

## 拿惡意下單走一遍

直播電商有一條現成的風險。[[rezero-risk|風控那章]]寫過:留言喊單當場佔住庫存,付款卻在檔期尾聲。有人喊單、佔住、不付,庫存最長會被白佔一整週。

先填四個詞。資產是**庫存**,威脅是**不打算付錢的人**,弱點是**先佔貨、後付款**這條規則。衝擊是真想買的客人搶不到,貨卡在幽靈訂單手上。

再走四種處置:

- **避免**:一律先付款才有貨。風險歸零,直播喊單的玩法也跟著歸零。當年對一般客人沒有走這條,對被 ban 的人走了:他們不能喊單,但可以去商城刷卡。**同一條風險,對不同的人用不同的處置。**
- **降低**:四級分級懲罰,從一顆確認鈕到永久封鎖。
- **轉移**:假設性的做法是跟廠商談條件,檔期後沒賣掉的可以退。這樣貨卡住的損失就有一部分不在自己身上。
- **接受**:換一個全新的帳號回來,有時就是擋不住。風控只能提高成本,不能消滅匿名。

最後一項就是剩餘風險。擋不住的那些人一直都在,問題只剩下:有沒有人說過「這樣可以,我們就承擔到這裡」。

這個例子還有一個地方值得看。弱點是「先佔貨、後付款」,可是它同時是這門生意的賣點。**很多弱點不是 bug,是某個人當初選的好處的另一面**,所以能決定要不要補它的人,通常不是工程師。

## 算得出來的部分:SLE × ARO = ALE

風險要排序,就得比大小。有兩種比法。

**定性**:用高、中、低去排。快,一場會議就做得完。缺點是每個人的「高」不一樣,而且排到最後大家都是「中」。

**定量**:換成錢。公式只有兩行:

- **單次預期損失(SLE,single loss expectancy)** = 資產價值 × 一次會損失幾成
- **年預期損失(ALE,annualized loss expectancy)** = SLE × **年發生率(ARO,annualized rate of occurrence)**

舉個例,下面的數字全是編的。一份進貨成本表值 600 萬,外流一次大概損失一半,SLE 是 300 萬。如果平均十年發生一次,ARO 是 0.1,ALE 就是每年 30 萬。這時候有人提議做一套存取紀錄,一年要花 12 萬。假設它能完全擋下來,一年省 30 萬、花 12 萬,划算。

算式本身沒有問題,問題在 0.1 是哪來的。你沒有被偷過,或者被偷過但不知道。一個猜出來的數字乘上三百萬,看起來就像一個算出來的數字。

### 機率估不準,就倒過來算

我的理解是,定量最好用的方向是倒過來:**不問「多久發生一次」,問「要多常發生,這筆錢才值得花」。**

同一個例子,12 萬 ÷ 300 萬 = 0.04,等於 25 年一次。會議上的問題就從「你覺得機率多少」變成「你相不相信,它 25 年內至少會發生一次?」前一題沒有人答得出來,後一題大部分人心裡有答案。

再保守一點,假設這套紀錄只能擋掉一半,門檻就變成 0.08,大約 12 年半一次。還是很多人會點頭。**結論對那個猜出來的數字不敏感,這個決定就可以做了**,不用等誰把機率估準。

倒過來算也會告訴你什麼時候該停。要是門檻算出來是「每個月發生一次才划算」,那就是[[pain-before-power|痛點還沒到,先別上重武器]]。

## 為什麼不能直接照抄錯誤預算

寫後端的人看到「接受一定程度的失敗」,多半會想到 [[sre-intro|error budget]]。兩者的精神很像:100% 都不是目標,先講好多少算夠,再決定投入多少。

可是有一個前提不一樣。**可靠度的失敗大多沒有惡意,資安的失敗有對手。**

- 硬碟不會因為你在 A 區多放了一份備援,就改去壞 B 區。攻擊者會。你補好一道門,他就去推下一道。
- [[sre-slo|SLI]] 量的是已經發生的事,過去 28 天的成功率對下個月有參考價值。「過去三年沒有被入侵」的參考價值小得多,而且它還有另一種解讀:被入侵了,沒有人發現。
- 99.9% 的請求成功是好成績。1,000 個入口擋住 999 個,對專門在找入口的人來說,就是還有一個。

所以 ARO 不是一個量好就能放著的常數。你改了系統、上了新聞、多了一個值錢的客戶,它就會變。這也是圖上左邊那條線存在的理由:**接受是有期限的。**

## 接受要寫什麼

NIST 對風險處置的其中一個定義,開頭用的字是 *intentional and informed decision*:刻意的、知情的決定。照這個標準,「沒有人提」和「提過但沒有結論」都不算。

一筆接受不需要表單系統,放在 repo 的 `docs/` 或 ticket 裡都行,五行就夠:

- **接受什麼**:換新帳號回來惡意下單的人擋不住。
- **最壞會怎樣**:熱門商品被佔住一整週,那一檔少賣。
- **為什麼不多做**:再嚴就得先付款,會傷到喊單的玩法。
- **誰決定的**:一個名字,而且是賠得起、也有權改變它的人。
- **什麼時候重看**:半年後;或單一檔期的幽靈訂單超過 5%。

(這是示範寫法,不是當年的文件,5% 也是編的。)

第四行最容易填錯。工程師發現的問題,常常就填了工程師的名字。但**發現風險的人,跟有權接受風險的人,通常不是同一個**。庫存被佔、生意少賣,承受的是業務;能決定改不改付款規則的,也是業務。工程師的工作是把前三行寫到對方看得懂,然後把第四行留給對的人。

反過來也成立。主管說「先上線,之後再補」,那就是一次接受。把這句話連同名字和日期寫下來,不是為了甩鍋,是因為「之後」沒有日期就不會來。

## 反思

### 把四種處置都走過,才知道自己跳過什麼

四種處置裡,工程師的手最快伸向「降低」:加驗證、加限流、加監控。惡意下單那個例子最漂亮的一刀卻是**避免**,而且只對一小群人避免:被 ban 的人不能喊單、可以刷卡。它不需要更準的偵測,因為那群人手上已經沒有可以濫用的信用了。

這個設計在當年是業務直覺長出來的。現在有了這四個詞,我會在動手加控制之前,先把另外三個也各問一次。

### 那一格空白,算不算接受

[[cissp-intro|上一篇]]填到第三格時是空的:誰看過進貨成本,當年沒有留紀錄。用這篇的標準再問一次,這算接受,還是沒人管?

是沒人管。當年沒有人提過要留紀錄,我們的腦袋全卡在前一題:到底哪些人看得到、哪些人可以改。這題一直在想,一直沒有想清楚,連提需求的人自己都分不清這些權限的差別。

所以那一格空著,不是有人評估過、決定先不做,是**前一題就把所有人的注意力用完了**。

回頭看,更麻煩的是簽名那一關。就算當年有人把這條風險寫下來,拿去給需求方簽,簽出來的也不算接受。接受要知情,而對方連「看得到」和「可以改」差在哪都還說不清楚,那個名字只是簽在一張看不懂的紙上。

這讓我對「接受要有人簽名」多加一個條件:**簽名之前,對方要能用自己的話講出最壞會怎樣。** 講不出來,問題就還在我這邊,是我沒有把它翻譯成他聽得懂的話。

### 我自己簽過的一張

一個人做東西的時候,沒有主管可以簽,風險還是在。我在[[ai-responsibility-premium|責任的保費]]裡畫過自己的自留額:部落格文章寫錯了,改掉、加一行更新紀錄,賠得起;[[travel-split|分帳工具]]壞了,朋友罵一頓,賠得起;要碰別人的錢或別人的資料,就超出我的承保能力。

那時候用的是保險的語言,現在看,它就是一份風險接受:寫了接受什麼、最壞會怎樣,也寫了到哪裡為止。它還缺一行,**什麼時候重看**。工具的能力一直在長,朋友也可能把工具再分享給朋友。沒有日期的接受,放久了就會變回沒人管。

---

*本篇對應第 10 版 Ch 2,2027 大綱 1.9。風險處置的定義引自 [NIST CSRC 詞彙表的 risk response 條目](https://csrc.nist.gov/glossary/term/risk_response)(出處 SP 800-161 Rev. 1)。*
