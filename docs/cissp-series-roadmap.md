# CISSP 讀書筆記 — 系列 Roadmap

內部規劃文件(不發佈;Astro 不會 build `docs/`)。系列鍵:`series: "CISSP 讀書筆記"`(作者 2027-01-02 確認;每篇照抄,一字不差)。英文系列名 `CISSP — Reading Notes`(同日確認,命名規則見 `docs/en-translation-glossary.md` A 區)。
書:*ISC2 CISSP Certified Information Systems Security Professional Official Study Guide*, 10th Edition(Mike Chapple, James Michael Stewart, Darril Gibson;Sybex / Wiley 2024)。**讀第 10 版(作者 2027-01-02 決定)**;第 11 版預定 2027 年 3 月出版,見下一節。

## 先看這個:書與考試大綱都在換版

查證日期 2027-01-02。出處見〈引用來源〉。

| | 現行 | 下一版 |
|---|---|---|
| 考試大綱 | 2024-04-15 生效,用到 2027-04-14 | **2027-04-15 生效**,大綱 PDF 已公開 |
| 書 | 第 10 版(2024),Chapple、Stewart、Gibson,21 章 | 第 11 版(2027-03,預購中),Chapple、Stewart,1056 頁 |
| 書名 | *ISC2 CISSP … **Official** Study Guide* | *CISSP … Study Guide*——Wiley 產品頁的書名**沒有「ISC2」也沒有「Official」** |
| 章節編排 | 主題式 21 章,跨 domain | Wiley 說改成照現行大綱的 domain 編排;**目次還沒公開,待核對** |

第 11 版的書名為什麼拿掉「Official」,Wiley 與 ISC2 的頁面都沒有說明,**不要在文章裡替它猜原因**。

八個 domain 的權重(兩欄都是 ISC2 官方數字):

| # | Domain(2027 大綱的名稱) | 2024 大綱 | 2027 大綱 |
|---|---|---|---|
| 1 | Security Governance and Risk Management(2024 名為 Security and Risk Management) | 16% | 13.6% |
| 2 | Asset Security | 10% | 12% |
| 3 | Security Architecture and Engineering | 13% | 12.8% |
| 4 | Communication and Network Security | 13% | 12.8% |
| 5 | Identity and Access Management (IAM) | 13% | 13.6% |
| 6 | Security Assessment and Testing | 12% | 11.2% |
| 7 | Security Operations | 13% | 12.8% |
| 8 | Software Development Security | 10% | 11.2% |

ISC2 自己點名的新增內容:AI 倫理、對抗式 AI 與模型下毒、後量子密碼、OT、SOAR / EDR / XDR、不可變備份、SSDF、shift left、memory-safe 語言。

**怎麼應付換版**:全系列讀第 10 版,章節表的章號就是第 10 版的章。旁邊另列 2027 大綱的 objective 編號,因為第 10 版是照 2024 大綱寫的,系列發布期間新大綱就會生效。

**寫作時的規矩**:正文以第 10 版為準;2027 大綱新增、第 10 版沒寫到的內容(例如對抗式 AI、不可變備份),動筆時先翻書確認真的沒有,再另找一手資料補上,並寫明「這段不在第 10 版裡」。第 11 版出版後不改讀,也不回頭改已發布的文章;只有內容變成錯的才更新。

## 定位

**資安不是一份控制項清單,是一連串「這個風險要不要擋、擋到哪裡、誰來承擔」的決定。** 這是工程師的讀書筆記,不是考試攻略:CISSP 的範圍很廣,拿它當地圖,把平常散在 K8s、Jenkins、資料庫、權限系統裡的安全決定收成同一套語言。(取向由作者 2027-01-02 確認。)

為什麼值得寫:站內目前只有 [[fode-10]] 從整體談安全,其他文章都是從單一工具切進去。[[k8s-rbac]] 講了最小權限、[[jenkins-credentials]] 講了金鑰輪替、[[sre-data-pipelines]] 講了還原演練,每一篇各自成立,沒有一篇回答「這些加起來夠不夠、漏了哪一塊」。這個系列補的就是那張總圖。

**護城河**:
1. **站內有現成的工程現場可以對照。** 書用假想公司舉例,這裡可以接真的系統:直播電商改了三次的權限([[rezero-permission]])、惡意下單的分級懲罰([[rezero-risk]])、留言者身分的綁定([[rezero-identity]])、收款回呼([[rezero-payment]])。
2. **同時有 EM 與 SRE 的位置。** CISSP 的題材一半是管理決定(風險、政策、人員、稽核),一半是工程。站上已經有兩邊的系列可以接。
3. **會說「不做」。** 書的立場是完整,小團隊的現實是排序。每篇要回答在人少、預算少的時候先做哪一個。

**罩門(寫成紀律)**:
1. **別變成縮寫字典。** 每篇只講清楚一個模型。縮寫出現時要回答它解什麼問題,答不出來就不提。
2. **別寫成題庫。** 不重製書上或任何題庫的題目;作者打算去考,考完之後**考試內容一個字都不寫**,連「有考到什麼」也不寫。
3. **別假裝是資安專家。** 作者打算考 CISSP,但還沒考,也沒說過有資安職務;文章只能寫「打算考」,不能暗示已經有證照或資安資歷。沒有第一手的篇就明講是讀書整理。
4. **法規不當法律意見寫。** 書以美國法為主,談台灣的《個人資料保護法》時另外查現行條文並標日期。
5. **不公開還能被利用的細節。** 前公司與現職的弱點、架構缺口一律不寫,抽象化也不行;站內自己的專案要修完才寫。攻擊手法講到「為什麼會成立、怎麼擋」為止。
6. **書的內容用自己的話整理。** 直接引句要短、標版本與章,並對過原文。

## 貫穿主軸

**每一道控制都要答得出三件事:保護什麼、擋的是誰、失效的時候誰會知道。**

| 標記 | 在問什麼 | 沒有它會怎樣 |
|---|---|---|
| **【保護什麼】** | 資產是什麼、值多少、誰負責 | 每樣東西都一樣重要,最後最貴的那樣反而沒圍好 |
| **【擋誰】** | 對手是誰、有什麼能力、從哪裡進來 | 裝了一堆工具,擋的是不存在的敵人 |
| **【失效時】** | 這道控制壞掉或被繞過,誰會在多久內發現、下一層是什麼 | 控制還在設定檔裡,實際上早就沒作用 |

呈現方式:每篇固定一節 **〈這道控制的三個問題〉**,拿該篇的一個具體控制填完三格;另外固定一節 **〈小團隊先做哪一個〉**,給排序與理由。不要在結尾複讀主軸句。

## 與既有系列的關係(差異化)

原則:**工具的做法留在原系列,這裡講判斷與全貌。** 已經寫過的機制只用一兩句帶過並連過去。

| 題目 | 那邊講什麼 | 這裡講什麼 |
|---|---|---|
| 資料安全與隱私 | **FoDE** [[fode-10]]:最小權限、資料是負債、縱深防禦的入門 | 分級、角色(owner / custodian / processor)、生命週期到銷毀(#4)。[[fode-10]] 是最接近的重疊篇,動筆前先重讀 |
| 授權 | **K8s** [[k8s-rbac]]:Role 與 Binding 怎麼用;**rezero** [[rezero-permission]]:三次改版的故事 | DAC / MAC / RBAC / ABAC 各自把決定權交給誰(#6)。故事不重講 |
| 機密管理 | **Jenkins** [[jenkins-credentials]]、**K8s** [[k8s-config-secret]]:機密怎麼進 pipeline 與 Pod | 金鑰的一生:產生、保管、輪替、撤銷、銷毀(#8) |
| 網路隔離 | **K8s** [[k8s-networkpolicy-cni]]、[[k8s-ingress-dns]]:設定與 CNI 的坑 | 分段的理由、東西向與南北向、零信任在反對什麼(#10) |
| 事故 | **SRE** [[sre-incident-response]]、[[sre-postmortem]]、**ai-craft** [[ai-incident-clock]]:指揮體系、無咎責檢討 | 多了一個會反應的對手:保全證據與盡快恢復會打架(#14) |
| 備份與還原 | **SRE** [[sre-data-pipelines]]:有備份不等於能還原;**K8s** [[k8s-cluster-admin]]:etcd 備份 | 從營運衝擊分析推出 RTO / RPO / MTD,再決定備援等級(#15) |
| 風險容忍 | **SRE** [[sre-slo]]:錯誤預算 | 機率估不準、對手會適應時,風險怎麼排序(#2) |
| 變更與上線審查 | **SRE** [[sre-automation-release]]、[[sre-production-readiness]] | 變更管理與修補的安全面(#13),不重講發布工程 |
| 測試與 policy as code | **IaC** [[iac-test-deliver]]、**SRE** [[sre-testing]]、**ai-craft** [[ai-guardrails]] | 弱點掃描、滲透測試、稽核三件事差在哪(#12) |
| 日誌與告警 | **Grafana** [[obs-logs-loki]]、[[obs-alerting]]:收集與告警的機制 | 安全日誌要記什麼、誰能改、誰在看(#13) |
| 稽核軌跡與正確性 | **DDIA** [[ddia-future]]:端到端正確性、可稽核的資料系統 | 可歸責性:紀錄能不能證明是誰做的(#6、#13) |
| 身分與風控 | **rezero** [[rezero-identity]]、[[rezero-risk]] | 拿來當威脅建模與身分驗證的案例(#3、#5) |
| 風險擺哪、責任歸誰 | **AEP** `aep-org-risk`(未發布)、**ai-craft** [[ai-responsibility-premium]] | 風險處置四選項、風險擁有者(#2)。組織設計留在 AEP,發布後再互連 |
| 主機硬化 | **Ansible** `ansible-security`(未發布):SSH、防火牆、自動更新的 playbook | 只講基線與飄移為什麼是安全問題(#13),實作等那篇 |
| 抽籤的可驗證性 | 單篇 [[lottery]]:可重現的隨機,並說明不適合密碼學用途 | #7 談密碼學安全的亂數時接回去 |

反過來的影響:[[fode-10]] 與 [[k8s-rbac]] 等舊文要不要補連到這個系列,等對應篇發布時逐篇決定。

## 涵蓋範圍與併篇理由

**八個 domain 都有歸屬,共 20 篇;第 10 版的 21 章涵蓋 20 章,Ch 10 不單獨成篇。** 不是一章一篇,標準是「一篇講清楚一個模型」:

- **拆開的**:Ch 1 的威脅建模獨立成 #3,供應鏈風險獨立成 #18,因為對工程師的用處比原書篇幅大。Ch 2 的風險管理(#2)與人員安全(#19)是兩個讀者場景。
- **合併的**:Ch 3 與 Ch 18(BCP / DRP)是同一條推理鏈的前後兩半(#15)。Ch 17 的事故應變與 Ch 19 的調查合成 #14,衝突點就在兩者之間。Ch 11 與 Ch 12 合成 #10,OSI 各層與協定名詞不逐一介紹。Ch 8 的安全模型(Bell-LaPadula、Biba)併進 #6,當成強制存取控制的例子。
- **不單獨寫的**:Ch 10 實體安全(3.8、3.9、7.14),對主要在雲上工作的軟體工程師用處較小;在 #11 的共同責任裡用一段交代。作者準備考試時仍要自己讀這一章(p.443–490)。
- **往後排的**:法規(#20)容易過時,也最容易寫成條文摘要。

`seriesOrder` = 寫作順序,不是書的章序。「2027 大綱」欄的編號以 ISC2 的 2027 大綱 PDF 為準;「第 10 版」欄已用書前的 Objective Map(p.xlv–lix)核對。兩版大綱到小數第一位(例 3.5)的編號都一一對得上,差別在標題用字與底下的細項,所以書的對照可以直接沿用。

**書上的對照(第 10 版 Objective Map,編號 → 章)**。動筆時查這裡,就知道要翻哪幾章:

- **Domain 1**:1.1 → 19、1.2 → 1、1.3 → 1、1.4 → 4、1.5 → 19、1.6 → 1、1.7 → 3、1.8 → 2、1.9 → 2、1.10 → 1、1.11 → 1、1.12 → 2
- **Domain 2**:2.1 → 5、2.2 → 5、2.3 → 16、2.4 → 5、2.5 → 5、2.6 → 5
- **Domain 3**:3.1 → 1/8/9/16、3.2 → 8、3.3 → 8、3.4 → 8、3.5 → 6/7/9/16/20、3.6 → 6/7、3.7 → 7/14/21、3.8 → 10、3.9 → 10、3.10 → 8
- **Domain 4**:4.1 → 11/12、4.2 → 11、4.3 → 12
- **Domain 5**:5.1 → 13、5.2 → 13、5.3 → 13、5.4 → 14、5.5 → 13/14、5.6 → 14
- **Domain 6**:6.1 → 15、6.2 → 15、6.3 → 15/18、6.4 → 15、6.5 → 15
- **Domain 7**:7.1 → 19、7.2 → 17/21、7.3 → 16、7.4 → 16、7.5 → 16、7.6 → 17、7.7 → 11/17/21、7.8 → 16、7.9 → 16、7.10 → 18、7.11 → 18、7.12 → 18、7.13 → 3、7.14 → 10、7.15 → 16
- **Domain 8**:8.1 → 20、8.2 → 15/20/21、8.3 → 20/21、8.4 → 16/20、8.5 → 20/21

章節表只列該篇主要會用到的章,跨篇的細項不重複列(例如 3.5 的密碼系統歸 #7,3.7 的 pass the hash 與 Kerberos 在 Ch 14,用到時再翻)。

容易找錯地方的四個:雲端與 serverless 在 Ch 16,不在 Ch 9;最小權限與職責分離在 Ch 16;SAST / DAST 在 Ch 15;人員安全(7.15,出差、脅迫)在 Ch 16,不在實體安全的 Ch 10。

★ = 投報率最高(2、3、6、8、14、15、16)。

## 第一批 — 共同語言:先會談風險

| # | slug | 第 10 版 | 2027 大綱 | 標題(暫定) | 主題 | 狀態 |
|---|---|---|---|---|---|---|
| 1 | `cissp-intro` | Ch 1 | 1.2、1.3、1.6 | 資安不是控制項清單:八個 domain 在回答什麼 | 機密性、完整性、可用性,加上真實性與不可否認性;三者會互相拉扯(加密弄丟金鑰就是可用性事故);八個 domain 畫成一張圖,並標出站內哪些文章已經站在上面;政策、標準、基線、指引、程序五層各管什麼;說清楚讀的是哪一版、為什麼不是考試攻略——接 [[fode-10]]、[[sre-intro]] | ✅ 已發布 |
| 2 | `cissp-risk` | Ch 2 | 1.9 | 風險不是「會不會出事」,是「誰決定接受它」 | 資產、威脅、弱點、風險四個詞怎麼連起來;定性與定量(SLE × ARO = ALE),以及 ARO 估不準時定量還剩什麼用;四種處置:降低、轉移、避免、接受;**要破的迷思**:沒處理不等於接受,接受要有人簽名;剩餘風險;對照錯誤預算:可靠度的失敗是隨機的,攻擊者會挑弱的地方打——接 [[sre-slo]]、[[ai-responsibility-premium]]、[[pain-before-power]]。**草稿定稿骨架**:主圖是處置流程(風險→避免/降低/轉移→剩餘風險→有權的人簽名了嗎→接受/沒人管);案例用 [[rezero-risk]] 的惡意下單;ARO 估不準就倒過來算損益兩平的頻率;接受紀錄五行 | 🚧 ★ |
| 3 | `cissp-threat-modeling` | Ch 1 | 1.10 | 威脅建模:在寫程式之前先當一次壞人 | 四步:畫資料流、標信任邊界、逐段問 STRIDE、排序;拿「留言下單」這條已公開的流程當案例從頭做一次(冒名、重放、惡意下單);**要破的迷思**:威脅建模是資安團隊的文件;產物:一頁可照抄的範本——接 [[rezero-comment-order]]、[[rezero-risk]]、[[rezero-payment]]、[[ooad-use-case]](extensions 是善意的例外,misuse case 是惡意的) | ⬜ ★ |
| 4 | `cissp-asset-data` | Ch 5、Ch 16(2.3) | 2.1–2.6 | 先知道手上有什麼:資料分級與它的一生 | 沒有清冊就沒有保護;分級要少到有人會用;owner、controller、custodian、processor 各負什麼責任;三種狀態(靜態、傳輸中、使用中);保留與銷毀,資料殘留在備份與日誌裡怎麼辦;2027 新增資產保留與退役——接 [[fode-10]]、[[fode-6]]、[[medallion-architecture]] | ⬜ |

## 第二批 — 身分與密碼學:工程師每天碰的那一半

| # | slug | 第 10 版 | 2027 大綱 | 標題(暫定) | 主題 | 狀態 |
|---|---|---|---|---|---|---|
| 5 | `cissp-authentication` | Ch 13、Ch 14(5.6) | 5.2、5.3、5.6 | 你怎麼證明你是你:身分驗證與聯合身分 | 識別、驗證、授權、歸責四步分開看;三種因素,以及兩個密碼不算雙因素;passkey 為什麼擋得住釣魚;SSO 與聯合身分把信任搬去哪裡、單點風險變成什麼;session 是驗證之後最常被忽略的一段——接 [[rezero-identity]]、[[k8s-rbac]] | ⬜ |
| 6 | `cissp-access-control` | Ch 14、Ch 8(安全模型) | 5.4、3.2 | 誰有權決定誰能進:DAC、MAC、RBAC、ABAC | 用「決定權在誰手上」分類:擁有者、系統規則、角色、屬性;Bell-LaPadula 與 Biba 的規則方向剛好相反,因為一個護機密、一個護完整;RBAC 的角色爆炸與 ABAC 的難以稽核是同一筆帳的兩邊;決策點與執行點分開——接 [[k8s-rbac]]、[[rezero-permission]] | ⬜ ★ |
| 7 | `cissp-crypto` | Ch 6、Ch 7 | 3.6、3.7 | 密碼學保證了什麼,又沒保證什麼 | 對稱、非對稱、雜湊、簽章各自給哪一種保證,做成一張對照圖;為什麼實務上都是混合使用;編碼、雜湊、加密三件事常被混用;密碼學安全的亂數;不要自己發明,大多數事故出在用法;後量子密碼只講「現在先收、以後再解」這個理由——接 [[k8s-config-secret]]、[[lottery]] | ⬜ |
| 8 | `cissp-keys-pki` | Ch 6、Ch 7 | 3.6 | 難的不是加密,是管鑰匙 | 憑證鏈在解「這把公鑰是誰的」;金鑰的一生:產生、分發、保管、輪替、撤銷、銷毀;憑證過期是可用性事故;KMS 與 HSM 把問題換成什麼;檢查題:能不能在十分鐘內換掉任何一把金鑰——接 [[jenkins-credentials]](那題就是從這篇來的)、[[k8s-cluster-admin]] | ⬜ ★ |

## 第三批 — 架構與網路:把設計做成預設安全

| # | slug | 第 10 版 | 2027 大綱 | 標題(暫定) | 主題 | 狀態 |
|---|---|---|---|---|---|---|
| 9 | `cissp-secure-design` | Ch 8、Ch 1、Ch 16(最小權限、職責分離) | 3.1、3.3、3.4 | 安全設計原則:壞掉的時候倒向哪一邊 | 最小權限、縱深防禦、職責分離、安全預設、保持簡單;重點放在 fail secure 與 fail open 的取捨(授權服務掛了,放行還是全擋);縱深防禦的檢查法:兩層會不會因為同一個原因一起失效——接 [[sre-cascading-failures]]、[[ooad-contracts]]、[[sre-automation-release]] | ⬜ |
| 10 | `cissp-network` | Ch 11、Ch 12 | 4.1–4.3 | 內網不等於安全:分段與零信任 | 邊界模型預設裡面的人可信,所以一台淪陷就全開;南北向與東西向;分段、微分段;零信任反對的是「用位置換信任」;傳輸加密保護哪一段、不保護哪一段——接 [[k8s-networkpolicy-cni]]、[[k8s-ingress-dns]]、[[k8s-service]] | ⬜ |
| 11 | `cissp-cloud-shared` | Ch 9、Ch 16(雲端與 serverless) | 3.5 | 雲端的共同責任:哪一段是你的 | IaaS、PaaS、SaaS、FaaS 的責任線怎麼移動;線移動了,資料與身分永遠是你的;容器與 VM 的隔離強度不同;設定錯誤為什麼比零日漏洞常見(數據待查,查不到就拿掉這句);實體安全一段帶過——接 [[iac-platforms]]、[[infra-k8s]]、[[rezero-ops]] | ⬜ |

## 第四批 — 維運:假設它會失效

| # | slug | 第 10 版 | 2027 大綱 | 標題(暫定) | 主題 | 狀態 |
|---|---|---|---|---|---|---|
| 12 | `cissp-assessment` | Ch 15 | 6.1–6.5 | 掃描、滲透測試、稽核:三種問法 | 弱點掃描問「有沒有已知的洞」,滲透測試問「串起來進不進得去」,稽核問「有沒有照自己說的做」;結果太多時怎麼排序(CVSS 是嚴重度,不是風險);例外要有期限與負責人——接 [[iac-test-deliver]]、[[sre-testing]]、[[ai-guardrails]] | ⬜ |
| 13 | `cissp-secops` | Ch 16、Ch 17(日誌與監控)、Ch 11(防火牆)、Ch 21(UEBA、惡意程式防護) | 7.2–7.5、7.7–7.9 | 日常維運就是防線:修補、基線、日誌 | 修補的真正成本是不敢更新;設定飄移是安全問題;特權帳號的管理;安全日誌要記什麼、誰能刪、誰在看;SIEM、SOAR、EDR、XDR 用一張圖說明各站在哪;告警疲勞——接 [[iac-servers]]、[[obs-logs-loki]]、[[obs-alerting]]、[[sre-toil]]、[[sre-automation-release]] | ⬜ |
| 14 | `cissp-incident` | Ch 17、Ch 19(調查) | 7.1、7.6 | 資安事故不是當機:對手還在裡面 | 與 SRE 事故的三個差別:對手會反應、證據不能毀、通報可能有法定義務;偵測、應變、減緩、通報、復原、矯正、檢討七步;**核心衝突**:重啟與重建是 SRE 的本能,卻會毀掉記憶體裡的證據;先隔離再決定;證據保管鏈;外洩時先換金鑰——接 [[sre-incident-response]]、[[sre-postmortem]]、[[jenkins-credentials]]、[[ai-incident-clock]] | ⬜ ★ |
| 15 | `cissp-bcp-dr` | Ch 3、Ch 18 | 1.7、7.10–7.13 | 備援要做到哪裡:從營運衝擊往回推 | BCP 顧的是業務、DRP 顧的是系統;先做營運衝擊分析,得出 MTD,再定 RTO 與 RPO,最後才選冷、暖、熱備援;順序反過來就會買錯;五種演練由輕到重;勒索軟體讓備份本身變成目標,所以要不可變備份——接 [[sre-data-pipelines]]、[[k8s-cluster-admin]]、[[redis-persistence]]、[[iac-principles]] | ⬜ ★ |

## 第五批 — 軟體、供應鏈、人與法規

| # | slug | 第 10 版 | 2027 大綱 | 標題(暫定) | 主題 | 狀態 |
|---|---|---|---|---|---|---|
| 16 | `cissp-sdlc` | Ch 20、Ch 15(SAST / DAST)、Ch 21(8.3)、Ch 8(3.10) | 8.1–8.3、3.10 | 把安全放進開發流程,而不是上線前那一關 | 每個階段該問的一題(需求、設計、實作、測試、部署、退役);SAST、DAST、SCA 各看得到什麼、看不到什麼;shift left 的反效果:把一堆警告丟給開發者;誤報率決定關卡活不活得下去;SSDF 只當檢查表——接 [[jenkins-multibranch]]、[[sre-production-readiness]]、[[ai-review-craft]]、[[pain-before-power]] | ⬜ ★ |
| 17 | `cissp-app-attacks` | Ch 21、Ch 20(安全程式碼、API) | 8.5、3.7 | 注入類攻擊只有一個根:資料被當成指令 | SQL injection、XSS、command injection、prompt injection 用同一張圖講;解法是把資料與指令分開,不是過濾字元;競態條件(TOCTOU)接回已寫過的 check-then-act;惡意程式的分類只留一段——接 [[ooad-contracts]]、[[rezero-inventory]]、[[redis-distributed-lock]] | ⬜ |
| 18 | `cissp-supply-chain` | Ch 1、Ch 20(外購軟體)、Ch 16(代管與雲端服務) | 1.11、8.4 | 你信任的比你寫的多:軟體供應鏈 | 一個專案裡自己寫的程式碼佔多少(**動筆時拿本站的 `package-lock.json` 實際數一次**);鎖版本、驗來源、SBOM 各擋哪一種攻擊;建置環境也是攻擊面;AI 產生的程式碼與 AI 推薦的套件算哪一種供應商——接 [[jenkins-shared-library]]、[[jenkins-workspace-artifact]]、[[k8s-packaging]]、[[responsibility-funnel]] | ⬜ |
| 19 | `cissp-people` | Ch 2(人員)、Ch 13(佈建)、Ch 14(提權)、Ch 16(7.15) | 1.8、1.12、5.1、5.5、7.15 | 離職那天,帳號呢:人員安全與權限的生命週期 | 到職、轉調、離職三個時點,轉調最容易漏(權限只加不減);定期權限覆核怎麼做才不是蓋章;職責分離在四個人的團隊做不到時的替代控制;外包邊界;意識訓練怎麼量;出差與脅迫情境一段帶過——接 [[rezero-permission]]、[[rezero-team]]、[[btl-9]] | ⬜ |
| 20 | `cissp-law-ethics` | Ch 4、Ch 19(倫理) | 1.1、1.4、1.5 | 法規與倫理:工程師該知道到哪裡 | 合規是底線,不是安全;due care 與 due diligence;書裡的美國法只講分類方式;台灣《個人資料保護法》另查條文;授權條款也是合規;ISC2 倫理守則與 AI 倫理;**系列收尾**:回到 #1 那張圖,標出作者真的改了哪些做法——接 [[fode-10]]、[[ai-responsibility-premium]] | ⬜ |

**供給紀律**:第一批四篇加上 #6、#8、#14、#15、#16 是骨幹,先寫完這九篇再評估後面。寫作跟不上就優先併篇:#7 併入 #8、#12 併入 #16、#20 併入 #1。

## 每篇的產物與圖(硬性要求)

| 要求 | 規矩 |
|---|---|
| 一張扛模型的深色 SVG | 例:責任線怎麼移動、四種存取控制的決定權在誰手上。裝飾性的盾牌與鎖頭不算 |
| 一份能照抄的產物 | 威脅建模範本、風險登記表、金鑰清冊欄位、離職檢查清單、事故前十分鐘清單 |
| 〈這道控制的三個問題〉 | 見〈貫穿主軸〉 |
| 〈小團隊先做哪一個〉 | 給排序;「現在不用做」也是答案 |
| 版本標示 | 文末寫明讀的是第 10 版哪一章,以及對應 2027 大綱的哪幾條 |

## 素材對照:哪幾篇有第一手

下面只列**已經發布在站上**的內容,引用時連過去,不另外添加情節。

| 篇 | 已發布的素材 | 還缺什麼 |
|---|---|---|
| #6、#19 | [[rezero-permission]]:權限改三次、外包看得到程式看不到資料、成本可見性先圍好 | 離職與轉調時實際怎麼收權限 |
| #3、#5 | [[rezero-risk]]、[[rezero-identity]]、[[rezero-payment]] | 當年有沒有從攻擊者的角度想過這些流程 |
| #8、#14 | [[jenkins-credentials]] 的反思:除錯時把帶 token 的請求印進日誌、團隊先刪紀錄才換金鑰 | 這兩段要先請作者確認能不能再引用、細節有沒有要更正 |
| #7 | [[k8s-config-secret]] 的反思:差點把密碼推上 git | 同上 |
| #15 | [[sre-data-pipelines]] 的反思、[[rezero-ops]] 的單機架構 | 有沒有真的做過還原演練 |
| #1、#2、#4、#9–#13、#16–#18、#20 | 沒有直接對應的第一手 | 訪談後再定;沒有就寫成讀書整理並明講 |

## 作者的決定(五題都已定案)

1. ✅ **讀哪一版**:第 10 版(作者 2027-01-02 決定)。
2. ✅ **目標**:工程師讀書筆記,不是考試攻略(作者 2027-01-02 確認)。
3. ✅ **系列名稱**:`CISSP 讀書筆記` / `CISSP — Reading Notes`(作者 2027-01-02 確認)。不含「Official」也不含版次;讀的是第 10 版這件事寫在 #1 與每篇文末。
4. ✅ **關聯圖的顏色**:與 `Google SRE 讀書筆記` 共用 `rose`(作者 2027-01-02 確認)。非灰色的 hue 都用過了;兩個系列在 /start/ 同一層,符合 aep 與 BTL 共用 pink 的先例。
5. ✅ **/start/ 放哪一層**:「橫切 · Cross-cutting」,接在 `obs` 之後(作者 2027-01-02 確認)。該層標題現在是「可靠度與可觀測性」,登記時要一起改寫。

## 作者口述(訪談紀錄)

- **2027-01-02,為什麼讀 CISSP**(原話):「我想去考 ai era感覺資安證照更加重要了」。這是 #1 開場的事實依據。系列仍然是工程師讀書筆記(同日稍早確認),考試是作者讀這本書的動機,不是文章的內容。
- **2027-01-02,什麼時候考**:「4/15 之前」。所以作者準備考試用的是**現行的 2024 大綱**,與第 10 版一致。章節表仍對照 2027 大綱,因為文章在 4/15 之後還會被讀;兩者用途不同,別混用。日期先不寫進文章。
- **2027-01-02,為什麼 AI 時代證照更重要**:AI 擬了三個方向(寫程式變便宜、攻擊變便宜、出事要有人負責),作者回「三點都對」,三點都寫進 #1 開場。
- **2027-01-02,先發布再校稿**:作者要在站上讀並校稿。#1 發布時**還沒有跟第 10 版 Ch 1 的內文對過**,作者讀完 Ch 1 後要回頭核對五種文件的定義。
- **2027-01-02,直播電商當年有沒有「誰看過成本」的存取紀錄**:「當年沒有」。#1 示範段第三格「失效時誰會知道」是空的,以此為據;#6、#13 談存取紀錄時也可以用。
- **2027-01-02,當年有沒有人提過要留成本的存取紀錄**(原話):「沒有 但就是一直在想到底哪些人看得到 哪些人可以改之類的 連需求方都認不清這些權限分別」。#2 反思第二段以此為據;「簽名之前對方要能講出最壞會怎樣」是 AI 從這句推出來的觀點,作者還沒確認。#6 談 RBAC 的粒度時也可以用。

## 待補的訪談題(動筆前一次問完)

- ✅ **當年有沒有人提過要留成本的存取紀錄?** 沒有,見〈作者口述〉。(#2 反思第二段)

作者沒說過的經驗與動機都列在這裡,**回答之前不寫進文章**。

- ✅ **為什麼想讀 CISSP?** 已答,見〈作者口述〉。可以追問:AI 時代為什麼讓資安**證照**更重要,是因為寫程式變便宜、攻擊變便宜,還是需要有人負責?這一句的理由要作者自己講。(#1 的開場)
- ✅ **打算什麼時候考?** 2027-04-15 之前,見〈作者口述〉。還要問:考試計畫與日期能不能寫進文章?兩個以上 domain 累計五年的年資夠不夠?
- 現職或過去有沒有做過弱點掃描、滲透測試、資安稽核或客戶的資安問卷?站在哪一邊?(#12)
- 有沒有處理過資安事故或疑似事故?哪些可以寫、要抽象到什麼程度?(#14)
- [[jenkins-credentials]] 反思裡的兩段經歷能不能再引用?(#8、#14)
- 管過修補或套件升級嗎?有沒有明知有洞卻決定先不修的例子,當時誰拍板?(#2、#13)
- 做過還原演練或災難演練嗎?結果如何?(#15)
- 直播電商當年,離職的人帳號怎麼收?最後資遣那段時間權限是誰處理的?(#19)
- 直播電商當年有沒有人攻擊或試探過系統?跟 [[rezero-risk]] 的惡意下單是不是同一回事?(#3)
- 個人專案(SportRecorder、GitCrisp、本站)做過什麼安全上的決定?有沒有刻意不做的?(#16、#18)
- 用 AI 寫程式時,哪些東西不給它看、哪些權限不給它?(#18)

## 術語表(Ubiquitous Language)

**英文欄填原書與大綱用字。** 通用詞看 `docs/ubiquitous-language.md`(稽核 audit、事故 incident、告警 alert、待命 on-call 都在那裡),這裡只放本系列特有的。寫作中遇到新術語就補一列。

標「大綱」的已對過 ISC2 2027 大綱 PDF;標「待核對」的是業界通行寫法,拿到書後對原文。

| 中文用詞 | 英文 | 備註 |
|---|---|---|
| 機密性 / 完整性 / 可用性 | confidentiality / integrity / availability | 大綱 1.2;縮寫 CIA 首次出現要展開 |
| 真實性 | authenticity | 大綱 1.2 |
| 不可否認性 | non-repudiation | 大綱 1.2;不寫「抗抵賴」 |
| 歸責 | accountability | 待核對;用途是追得到是誰做的,別跟 SRE 系列的「無咎責」混淆 |
| 政策 / 標準 / 基線 / 指引 / 程序 | policy / standard / baseline / guideline / procedure | 第 10 版 Objective Map 1.6;只有指引是建議,其他四種是必須;不寫「指南」「流程」 |
| 資產 | asset | 大綱 Domain 2 |
| 威脅 / 弱點 / 風險 | threat / vulnerability / risk | 大綱 1.9;三個詞不互換;vulnerability 不寫「脆弱性」;口語的「漏洞」只在指特定 CVE 時用 |
| 控制(項) | control | 大綱 1.9;不寫「管控措施」 |
| 風險處置 | risk response / risk treatment | 大綱 1.9 |
| 降低 / 轉移 / 避免 / 接受 | mitigate / transfer / avoid / accept | NIST 詞彙表(SP 800-39)另有 share;書的用字與分幾種待核對;不寫「減輕」「規避」 |
| 定性 / 定量 | qualitative / quantitative | 待核對;風險分析的兩種比法 |
| 剩餘風險 | residual risk | NIST 詞彙表(SP 800-30 Rev. 1);書的用字待核對 |
| 單次預期損失 / 年發生率 / 年預期損失 | SLE / ARO / ALE | 待核對;首次出現附英文全名 |
| 威脅建模 | threat modeling | 大綱 1.10;動作寫「威脅建模」,產出寫「威脅模型」 |
| 信任邊界 | trust boundary | 待核對 |
| 應有注意 / 應盡查證 | due care / due diligence | 大綱 1.3;中文譯法各家不同,一律附英文 |
| 資料分級 | data classification | 大綱 2.1;不寫「資料分類」 |
| 資料擁有者 / 控制者 / 保管者 / 處理者 | owner / controller / custodian / processor | 大綱 2.4 |
| 資料殘留 | data remanence | 大綱 2.4 |
| 身分驗證 | authentication | 大綱 5.2;K8s 系列寫「認證」,**待統一**(見表後) |
| 授權 | authorization | 大綱 5.4 |
| 聯合身分 | federated identity | 大綱 5.3 |
| 佈建 / 取消佈建 | provisioning / deprovisioning | 大綱 5.5 |
| 自主 / 強制 / 角色型 / 屬性型存取控制 | DAC / MAC / RBAC / ABAC | 大綱 5.4;內文用縮寫,首次附全名;網路的 MAC address 要寫全 |
| 政策決策點 / 政策執行點 | policy decision point / policy enforcement point | 大綱 5.4 |
| 最小權限 | least privilege | 大綱 3.1 |
| 縱深防禦 | defense in depth | 大綱 3.1;[[fode-10]] 已用;SRE 系列寫「深度防禦」,**待統一** |
| 職責分離 | segregation of duties / separation of duties (SoD) | 第 10 版(3.1.6)用 segregation,2027 大綱改用 separation;英文版文章用 separation;ooad 系列的「責任」是 responsibility,不是同一個詞 |
| 安全預設 | secure defaults | 大綱 3.1 |
| 失效時關閉 / 失效時放行 | fail securely / fail open | fail securely 見大綱 3.1;fail open 待核對 |
| 零信任 | Zero Trust | 大綱 3.1 |
| 共同責任 | shared responsibility | 大綱 3.1 |
| 對稱 / 非對稱加密 | symmetric / asymmetric | 大綱 3.6 |
| 雜湊 | hash | 不寫「哈希」 |
| 數位簽章 / 數位憑證 | digital signature / digital certificate | 大綱 3.6;「憑證」專指 certificate,credential 依語境寫「帳密」或「機密」 |
| 金鑰管理 / 金鑰輪替 | key management / key rotation | 大綱 3.6 |
| 後量子密碼 | post-quantum cryptography | 大綱 3.6 |
| 微分段 | micro-segmentation | 大綱 4.1 |
| 南北向 / 東西向流量 | north-south / east-west traffic | 大綱 4.1 |
| 弱點評估 / 滲透測試 | vulnerability assessment / penetration testing | 大綱 6.2 |
| 負責任揭露 | responsible disclosure | 2027 大綱 6.4;第 10 版(6.4.3)用 ethical disclosure |
| 證據保管鏈 | chain of custody | 待核對 |
| 數位鑑識 | digital forensics | 大綱 7.1;不寫「取證」 |
| 營運衝擊分析 | business impact analysis (BIA) | 大綱 1.7 |
| 營運持續 / 災難復原 | business continuity (BC) / disaster recovery (DR) | 大綱 1.7、7.11 |
| 最大可容忍中斷時間 | maximum tolerable downtime (MTD) | 待核對 |
| 復原時間目標 / 復原點目標 | RTO / RPO | 待核對;內文用縮寫 |
| 冷 / 暖 / 熱備援站點 | cold / warm / hot site | 大綱 7.10 |
| 不可變備份 | immutable backup | 大綱 7.10;與 IaC 系列的「不可變基礎設施」同一個「不可變」 |
| 軟體物料清單 | Software Bill of Materials (SBOM) | 大綱 1.11、8.1 |
| 軟體組成分析 | Software Composition Analysis (SCA) | 大綱 8.4 |
| 供應鏈風險管理 | Supply Chain Risk Management (SCRM) | 大綱 1.11 |

**發現的站內不一致(這次沒有動文章)**:「縱深防禦」與「深度防禦」並存;authentication 在 K8s 系列寫「認證」。建議全站定「縱深防禦」;authentication 是否一律改「身分驗證」影響舊文較多,等寫到 #5 時請作者決定,再提升到全站術語表。

## 引用來源

**已核對(2027-01-02)**:

- 第 10 版 Objective Map,p.xlv–lix,作者拍的 15 頁照片,完整無缺頁。
- ISC2,*CISSP Certification Exam Outline* 頁面:現行大綱 2024-04-15 生效、八個 domain 與權重、新大綱 2027-04-15 生效的公告。<https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline>
- ISC2,2027 版大綱 PDF(英文,15 頁,檔尾標 09/26),從上面那頁連過去:新權重、全部 objective 編號、考試形式(CAT、3 小時、100–150 題、700/1000)。**本檔的「2027 大綱」欄以這份為準。**
- ISC2 Insights,*2027 CISSP Exam Outline Update*(2026-11-24):兩版差異。<https://www.isc2.org/insights/2026/11/cissp-exam-outline-update>
- Wiley 產品頁,第 11 版:書名、作者、2027 年 3 月、1056 頁、ISBN 978-1-394-46233-9、「章節照大綱 domain 編排」。<https://www.wiley.com/en-us/cissp-certified-information-systems-security-professional-study-guide-11th-edition-p-9781394462339>
- 第 10 版的 21 章章名:**已對過作者手上那本的「Contents at a Glance」(照片,2027-01-02),全部一致**;正文 p.1–1054,附錄從 p.1055 起,索引從 p.1133 起。作者、年份、ISBN(9781394254699)來自電子書通路 Perlego,還沒對版權頁;Wiley 的第 10 版產品頁查證當天回 404。<https://www.perlego.com/book/4430135/isc2-cissp-certified-information-systems-security-professional-official-study-guide-pdf>

- NIST CSRC 詞彙表(2027-01-02 查):risk、threat、vulnerability、residual risk、risk response。風險處置的「intentional and informed decision」出自 SP 800-161 Rev. 1;SP 800-30 Rev. 1(2012-09)在 NIST 頁面上仍是最終版。只讀了詞彙表,沒有讀各份 SP 的全文。<https://csrc.nist.gov/glossary/term/risk_response>

**待核對**:

- #2 是在沒有 Ch 2 內文的情況下寫的。作者讀完要核對:處置分成幾種(書可能把嚇阻、忽視也列進去)、SLE / ARO / ALE 的定義與暴露係數(exposure factor)的寫法、風險由誰接受。

- 第 10 版的作者與年份,以手上那本的版權頁為準。
- 第 11 版目次還沒公開。這個系列不讀第 11 版,只在 #1 提一句有新版;零售通路 Target 寫 2027-03-09 上市,Wiley 只寫 3 月。
- 2027 大綱新增的細項(OT、HSM、CNAPP、AI 威脅、SOAR、EDR / XDR、SSDF、FaaS 等)沒有列在第 10 版的 Objective Map 裡。**沒列不等於書裡沒寫**,動筆時查索引再下結論。
- 有沒有繁體中文考試:大綱頁的語言只寫 Chinese,PDF 的 CAT 說明寫 Simplified Chinese,沒有提到繁體。

**動筆時再查的一手資料(還沒讀,不能當已引用)**:NIST SP 800-30(風險評估)、800-61(事故應變)、800-207(零信任)、800-218(SSDF)、OWASP Top 10、Shostack *Threat Modeling*、全國法規資料庫的《個人資料保護法》。引用前確認最新修訂版次。

## 建議閱讀順序

1. **共同語言**(1→2→3→4):先有風險與威脅的說法,後面每道控制才知道在擋什麼。
2. **每天都碰的**(5→6→8):身分、授權、金鑰。#7 可以在讀 #8 之前補。
3. **假設會失效**(9→13→14→15):設計時想好倒向哪邊,出事時才有路走。
4. **寫程式的人**(3→16→17→18):只想讀跟開發有關的,走這條。
5. **帶團隊的人**(2→19→20)。

## 開新系列的落地檢查清單

**第一篇發布時同一批做(2027-01-02 完成)。** `series.ts` 一登記,/start/ 的系列 chip 就會出現,所以不能提早。

1. ✅ 作者確認版本、目標、系列名、顏色與層級(2027-01-02)。
2. ✅ `src/data/series.ts`:`{ slug: 'cissp', name, enName, blurb, enBlurb, color: 'var(--hue-pink)' }`(橫切層的顏色)。
3. ✅ `src/components/Graph.jsx`:`SERIES` 加一列,標籤 `CISSP`,顏色 `rose`,並寫註解說明與 SRE 共用的理由。
4. ✅ `src/pages/start.astro` 與 `src/pages/en/start.astro`:兩個檔都加 `sGroup('cissp', …)`,該層的標題與 blurb 一起改。
5. ✅ `docs/en-translation-glossary.md` A 區補一列,與 `enName` 一致。
6. ✅ 分享圖只產這篇的:`node scripts/gen-og.mjs cissp-intro en/cissp-intro`(英文版還沒有就只產中文)。
7. ✅ 本檔 #1 的狀態改 `✅ 已發布`。
8. ✅ `npm test`、`npm run build`,並在 dev server 看 /start/、關聯圖與文章頁。

## 寫每篇時的慣例

- front matter:`series: "CISSP 讀書筆記"`、`seriesOrder: <#>`、`category: tech`、`draft: true`(寫好再發)。
- tags 用 ASCII:`security` + `book-notes` + 該篇主題(如 `risk`、`iam`、`cryptography`、`incident`)。`cissp` 也當 tag。
- 依 `.claude/skills/writing-blog-post`:招牌深色 SVG、比原書清楚的摘要、真實反思;SVG 內不可有空行;wikilink label 內不放反引號;figcaption 內不放 `[[wikilink]]`。
- 台灣用語看 `docs/zh-tw-style-guide.md` 與全站術語表,系列用詞看上面的術語表。
- **「我」只寫作者做過、說過的事。** AI 代做的(例如代數套件數量)要寫明。沒有第一手就寫「書上說」「我的理解是」,不編場景。
- **推上公開 PR 前**掃過金鑰、內部網域、公司名與人名;範例用的 token 一律寫明顯的假值。
- 表格在手機寬度下超過三欄就太擠,文章裡改成清單(這份內部文件不受限)。
- cross-link 照〈與既有系列的關係〉那張表;還沒發布的篇先不連。
- Git:開 branch → push → PR,不直接動 master(CLAUDE.md 硬規矩)。

## 修訂紀錄

- **2027-01-02(Objective Map 核對)**:用作者拍的書前對照表核對章節表。**先前記的有誤,已更正**:7.15 不屬於實體安全(Ch 10),書放在 Ch 16,改歸 #19;#11 的雲端內容主要在 Ch 16。另外補上 #4、#5、#8、#9、#13、#16–#19 漏列的章。篇目與順序沒有動。
- **2027-01-02(考試時間)**:作者打算在 2027-04-15 之前考,準備用 2024 大綱。文章的對照欄、篇目與順序沒有動。
- **2027-01-02(目次核對與動機)**:作者提供第 10 版目次照片,21 章章名全部核對一致。作者說明讀這本書是想考 CISSP,記進〈作者口述〉;系列定位與篇目沒有動。objective map 還沒核對,考試日期待問。
- **2027-01-02(顏色與層級定案)**:作者確認關聯圖與 SRE 共用 `rose`、/start/ 放「橫切」層。規劃階段的五題都定案,實際登記仍等第一篇發布。
- **2027-01-02(目標與系列名定案)**:作者確認當工程師讀書筆記寫,系列名用 `CISSP 讀書筆記` / `CISSP — Reading Notes`。還開著的剩關聯圖顏色與 /start/ 的層級;主軸與篇目仍是提案,動筆時可調。
- **2027-01-02(版本定案)**:作者決定讀第 10 版。開頭的換版說明改成寫作規矩;篇目與順序沒有動。其餘四題(目標、系列名、顏色、/start/ 的層級)還開著。
- **2027-01-02(開檔)**:查證書的版次與 ISC2 兩版大綱、掃過站內既有文章與 roadmap 之後寫成第一版。定位、主軸、篇目與系列名都是提案,作者還沒確認;作者的動機與資安經驗沒有代寫,列在〈待補的訪談題〉。
