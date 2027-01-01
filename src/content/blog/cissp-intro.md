---
title: "資安不是控制項清單:CISSP 的八個 domain 在回答什麼"
date: 2027-01-02
category: tech
description: "新系列開場,讀 CISSP 官方指南第 10 版。八個 domain 看起來像八疊要背的名詞,重新排過之後只剩三個問題:保護什麼、怎麼擋、擋不住的時候誰會知道。拿直播電商當年「誰看得到成本」這道控制填一次,第三格是空的。"
tags:
  - cissp
  - security
  - book-notes
series: "CISSP 讀書筆記"
seriesOrder: 1
comments: true
draft: false
---
我想去考 CISSP。AI 時代,我覺得資安證照更重要了,理由有三個:

- **寫程式變便宜了**,值錢的變成判斷「該不該這樣做」。
- **攻擊也變便宜了**,懂防守的人更缺。
- **AI 給得出答案,但出事要有人負責**,證照是在證明你擔得起。

這個系列是準備過程的讀書筆記,讀的是*ISC2 CISSP Certified Information Systems Security Professional Official Study Guide* 第 10 版。它不是考試攻略,不整理考點,也不放題目。要留下來的是另一種東西:一個寫後端的人讀完之後,對手上的系統會多問哪幾個問題。

CISSP 的範圍分成八個 domain,從法規、密碼學一路到機房的門禁。照著目錄讀,很容易讀成八疊名詞,最後帶走一張長長的控制項清單:要加密、要多因素驗證、要掃弱點、要留日誌。清單上每一項都對,可是它沒辦法告訴你,明天早上該先做哪一項。

所以第一篇先講整個系列的主張:

**資安是一連串決定:這個風險要不要擋、擋到哪裡、誰來承擔。** 控制項是決定之後的產物。

## 安全到底在保護什麼性質

先把「安全」這個詞拆開。大家最熟的是 CIA 三個字母,考試大綱在後面又加了兩個:

| 性質 | 它在問什麼 | 壞掉的樣子 |
|---|---|---|
| **機密性** Confidentiality | 不該看的人看得到嗎? | 進貨成本流到外面 |
| **完整性** Integrity | 有人能偷偷改它嗎? | 訂單金額被改過,帳對不起來 |
| **可用性** Availability | 要用的時候在嗎? | 直播開始了,系統進不去 |
| **真實性** Authenticity | 它真的是它說的那個來源嗎? | 有人假冒銀行送來「已付款」通知 |
| **不可否認性** Non-repudiation | 做的人事後賴得掉嗎? | 退款按下去了,每個人都說不是我 |

把五個拆開來看,是因為**它們會互相拉扯**:

- 硬碟全加密,機密性上去了。金鑰弄丟的那天,資料就永久消失,這是可用性事故。
- 備份多放兩份,可用性上去了。資料外流的地方也多了兩個。
- 密碼錯三次就鎖帳號,擋得住猜密碼的人。想癱瘓你的人,只要對每個帳號各猜錯三次。

一道控制在某個性質上加分,常常在另一個性質上扣分。所以「這樣安不安全」這句話其實問不出答案,要問的是「這份資料最怕哪一種壞法」。帳務資料怕被改,健康資料怕被看,直播當下的庫存怕查不到。最怕的不一樣,先做的事就不一樣。

## 八個 domain,三個問題

八個 domain 的官方順序是 1 到 8。這裡換個方式排,變成三層:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 480 560" role="img" aria-label="CISSP 八個 domain 重新排成三層。第一層問保護什麼、擋誰:domain 1 安全治理與風險管理,決定哪些風險要處理;domain 2 資產安全,盤點手上有什麼、多重要。往下到第二層,問怎麼擋:domain 3 安全架構與工程,設計時就少開洞;domain 4 通訊與網路安全,誰連得到誰;domain 5 身分與存取管理,誰能做什麼;domain 8 軟體開發安全,程式自己別開門。再往下到第三層,問擋不住時誰會知道:domain 6 安全評估與測試,主動去找破口;domain 7 安全維運,偵測、應變、復原。右側有一條線從第三層回到第一層:發現的事回頭改決定。" style="width:100%;max-width:560px;height:auto;margin:0 auto;">
    <defs><marker id="cissp1a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker><marker id="cissp1b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#e05a7d"/></marker></defs>
    <rect x="10" y="10" width="420" height="124" rx="10" fill="#1f2330" stroke="#d6a45c" stroke-width="1.4"/>
    <text x="26" y="36" fill="#d6a45c" font-size="15" font-weight="bold">① 保護什麼、擋誰</text>
    <rect x="24" y="50" width="190" height="70" rx="7" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="119" y="78" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">1 治理與風險管理</text>
    <text x="119" y="102" fill="#9aa4b2" font-size="12" text-anchor="middle">哪些風險要處理</text>
    <rect x="226" y="50" width="190" height="70" rx="7" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="321" y="78" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">2 資產安全</text>
    <text x="321" y="102" fill="#9aa4b2" font-size="12" text-anchor="middle">手上有什麼、多重要</text>
    <line x1="220" y1="136" x2="220" y2="164" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp1a)"/>
    <rect x="10" y="170" width="420" height="206" rx="10" fill="#1f2330" stroke="#4f6df5" stroke-width="1.4"/>
    <text x="26" y="196" fill="#4f6df5" font-size="15" font-weight="bold">② 怎麼擋</text>
    <rect x="24" y="210" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="119" y="238" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">3 架構與工程</text>
    <text x="119" y="262" fill="#9aa4b2" font-size="12" text-anchor="middle">設計時就少開洞</text>
    <rect x="226" y="210" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="321" y="238" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">4 通訊與網路</text>
    <text x="321" y="262" fill="#9aa4b2" font-size="12" text-anchor="middle">誰連得到誰</text>
    <rect x="24" y="292" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="119" y="320" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">5 身分與存取</text>
    <text x="119" y="344" fill="#9aa4b2" font-size="12" text-anchor="middle">誰能做什麼</text>
    <rect x="226" y="292" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="321" y="320" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">8 軟體開發安全</text>
    <text x="321" y="344" fill="#9aa4b2" font-size="12" text-anchor="middle">程式自己別開門</text>
    <line x1="220" y1="378" x2="220" y2="406" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp1a)"/>
    <rect x="10" y="412" width="420" height="124" rx="10" fill="#1f2330" stroke="#e05a7d" stroke-width="1.4"/>
    <text x="26" y="438" fill="#e05a7d" font-size="15" font-weight="bold">③ 擋不住時,誰會知道</text>
    <rect x="24" y="452" width="190" height="70" rx="7" fill="#262b3a" stroke="#e05a7d" stroke-width="1.2"/>
    <text x="119" y="480" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">6 評估與測試</text>
    <text x="119" y="504" fill="#9aa4b2" font-size="12" text-anchor="middle">主動去找破口</text>
    <rect x="226" y="452" width="190" height="70" rx="7" fill="#262b3a" stroke="#e05a7d" stroke-width="1.2"/>
    <text x="321" y="480" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">7 安全維運</text>
    <text x="321" y="504" fill="#9aa4b2" font-size="12" text-anchor="middle">偵測、應變、復原</text>
    <path d="M430,474 L450,474 L450,72 L436,72" fill="none" stroke="#e05a7d" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#cissp1b)"/>
    <text x="467" y="273" fill="#e05a7d" font-size="12.5" text-anchor="middle" transform="rotate(90 467 273)">發現的事,回頭改決定</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">數字是官方編號,分層是這個系列自己的排法。大家談資安時多半直接跳進第二層;第一層沒做,不知道在擋誰;第三層沒做,不知道擋住了沒有</figcaption>
</figure>

分層只是方便記,界線沒有這麼乾淨。日誌要在設計時就留好,權限也得定期回頭檢查。它的用處在於:遇到任何一道控制,都可以拿三層各問一次。

**保護什麼,擋的是誰,失效的時候誰會知道。** 後面每一篇都會回到這三個問題。

## 站內已經站在哪幾格

這個部落格寫過的安全題目,幾乎都是從某個工具切進去的。放回這張圖上,分布很不平均:

- **① 保護什麼、擋誰**:[[fode-10|資料既是資產也是負債]]談過資料這一半,[[rezero-risk|直播的風控]]談過惡意下單的人。完整的風險評估還沒有寫過。
- **② 怎麼擋**:這層最擠。[[k8s-rbac|RBAC]]、[[k8s-networkpolicy-cni|NetworkPolicy]]、[[jenkins-credentials|憑證管理]]、[[k8s-config-secret|Secret 只是 base64]] 都在這裡。
- **③ 擋不住時,誰會知道**:借用的多。[[sre-incident-response|事件應變]]和[[sre-data-pipelines|還原演練]]講的是系統自己壞掉。有人故意弄壞、而且還躲在裡面的情況,還沒有寫過。

第二層擠、兩頭空,大概也是很多工程團隊的樣子。第二層的東西有工具可裝,裝完看得見;第一層要開會做決定,第三層要有人一直看。

## 決定要寫在哪:五種文件

決定做完要有地方放,不然三個月後沒有人記得。CISSP 把這些文件分得很細,常見的有五種。用「機密不進 git」這件事各寫一句,差別就清楚了:

- **政策(policy)**:公司的立場,說明為什麼。「機密外洩會直接傷到客戶,所以機密必須集中保管。」
- **標準(standard)**:一定要做到的具體要求。「所有機密放在指定的 secret manager,不得寫進程式碼。」
- **基線(baseline)**:最低限度的設定,低於它就不算合格。「每個 repo 都要開 secret scanning。」
- **指引(guideline)**:建議做法,可以有例外。「優先用短命 token。」
- **程序(procedure)**:照著做的步驟。「發現外洩時:先換金鑰,再查用過的紀錄,最後清殘留。」

五種裡只有指引是**建議**,其他四種都是**必須**。最常見的麻煩是把兩者混在一起寫:一份文件裡全是「應該」,出事之後才在爭那句到底算不算規定。

## 這道控制的三個問題

拿一道真的存在過的控制來試。[[rezero-permission|直播電商的權限系統]]裡,最敏感的資料是**成本**,也就是公司跟廠商的進貨價。誰看得到成本是單獨管的,跟職能分開。

- **保護什麼?** 進貨成本的機密性。這一格當年答得很清楚,它是整個系統最貴的資訊。
- **擋的是誰?** 工作上不需要看成本的內部人員,還有外包。外包工程師看得到程式,但碰不到正式環境,也碰不到資料。
- **失效的時候,誰會知道?** 當年答不出來。誰看過成本,我們沒有留紀錄。那篇的〈重來會怎麼做〉才補上這一條:敏感資料的存取要留 audit,誰在什麼時候看了成本,要查得到。

前兩格答得出來,第三格是重來才補的。權限擋得住「不該看的人去看」,擋不住「看得到的人帶出去」;後面這種事如果發生過,沒有紀錄就不會有人知道。

這就是三個問題的用法。它不會告訴你這道控制好不好,它會指出**哪一格是空的**。

## 小團隊先做哪一個

八個 domain 全做,需要一個部門。人少的時候,第一步可以縮成一張表,只填三欄:

1. 列出**最貴的三樣東西**。外流、被改、不見,哪一種會讓公司最痛?
2. 每一樣後面寫上**現在誰碰得到**,包含服務帳號、外包、離職的人。
3. 再寫上**出事的話誰會發現、多久會發現**。答案是「客戶會打電話來」也照寫。

這張表一個下午填得完,不需要買任何工具。填完之後,最貴又沒有人會發現的那一列,就是明天早上該做的事。

弱點掃描、零信任、SIEM 都可以晚一點。它們各自有用,但在這張表出來之前,沒有人知道它們該對準哪裡。

## 這個系列怎麼走

順序照對工程師的用處排,不照書的章序:

1. **共同語言**:風險、威脅建模、資料分級。
2. **每天都碰的**:身分驗證、存取控制、密碼學、金鑰管理。
3. **設計**:安全設計原則、網路分段、雲端的共同責任。
4. **假設它會失效**:評估、日常維運、事故、備援。
5. **寫程式的人與組織**:開發流程、注入攻擊、供應鏈、人員、法規。

版本先說清楚。第 10 版對應的是 2024 年的考試大綱;ISC2 已經公布新大綱,2027 年 4 月 15 日生效,權重有調整,也加進對抗式 AI、後量子密碼這些題目。文章以第 10 版為主,書裡沒有的會另外註明來源。

## 反思

### 缺的是眼睛

把直播電商那個系列兩章的「重來」擺在一起看,會看到同一件事。[[rezero-permission|權限]]那章,重來要補的是存取紀錄;[[rezero-risk|風控]]那章,重來要補的那一節,標題就叫「給風控裝上眼睛」。兩道控制當年都有擋,兩道都缺了回頭看的那一段。

這很符合做產品的慣性。「擋」是功能,做完可以 demo;「看得到有沒有擋住」沒有人會開需求單。哪天有人問「成本有沒有被不該看的人看過」,沒有紀錄的系統只能回答「應該沒有」。

### 先圍最貴的,這個排序還是對的

權限那章我寫過一個判斷:先用最笨的方式把最貴的資料圍死,再慢慢優化模型的優雅度。換成這篇的語言,就是第一層先做,第二層可以醜一點。權限模型改了三次都沒有出事,靠的是最貴的那樣東西從第一天就有人管。

用三個問題的語言說,後面還要接一句:**圍好之後,要有人看得到圍欄。** 沒有人看的圍欄,跟沒有圍欄的差別,只在於你比較放心。

---

*本篇對應第 10 版 Ch 1,2027 大綱 1.2、1.3、1.6。*
