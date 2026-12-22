import { EssayQuestion } from '../types/question';

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 'essay-01',
    chapter: 'Ch08',
    examRefs: '95(Q3)、98(Q3)、99(Q3)、100(Q3)、104(Q2)、106(Q2)、107(Q2)、110(Q2)、未標年(Q2)',
    frequency: '9 / 9 份（100% 絕對必考）',
    title: 'Router 工作原理、Routing Table 欄位、Routing Protocol 與 ARP 關聯',
    prompt:
      '(a) 請詳細說明 Router 的工作原理（須包含一個典型 Routing Table 的各項欄位與意義，以及 Router 收到一個封包後的完整處理流程）。\n(b) 說明 Routing Protocol 與 Router 之間有什麼關聯。\n(c) Router 是否需要 ARP 協定？無論是否需要請說明原因。',
    keyPoints: [
      '完整列出 Routing Table 的 6 個欄位與意義：Row Number、Destination、Mask、Metric、Interface、Next-Hop Router（含 Local 的意義）',
      '階段 1（Find All Row Matches）：取出封包 Destination IP，逐一與路由表「全部每一列」的 Mask 進行位元 AND 運算，比對結果是否等於 Destination 欄位',
      '階段 2（Find the Best-Match Row）：採用最長前綴匹配（Longest Prefix Match，遮罩中 1 最多者）；若平手（Tie），則比較 Metric（Cost 選小、Speed 選大）',
      '階段 3（Send the Packet Out）：TTL 減 1（若歸 0 丟棄並回報 ICMP），依最佳列的 Interface 與 Next-Hop Router 轉送；若為 Local 則直接送交該介面所連本地子網路的目的主機',
      'Routing Protocol 關聯：Router 依 Routing Table 轉送個別封包（Routing/Forwarding）；Dynamic Routing Protocol（如 OSPF、BGP）讓相鄰 Router 交換拓樸資訊，以自動建立並動態更新 Routing Table',
      '是否需要 ARP：需要。Router 雖在 Layer 3 查出下一跳 IP，但封包在乙太網路（Layer 2）傳送前須封裝成 Frame，必須透過 ARP 查詢 Next-Hop Router（或本地目的主機）IP 對應的實體 MAC（EUI-48）位址',
    ],
    modelAnswer: `### (a) Router 工作原理與 Routing Table

**1. 典型 Routing Table 的 6 個欄位（Ch08 P31）**
* **Row Number**：路由表中該筆路由規則的編號。
* **Destination**：該列規則管轄的目的網路或子網路 IP 範圍。
* **Mask（/Prefix）**：與 Destination 搭配定義網路部與子網路部的長度（如 \`255.255.255.0\` 或 \`/24\`）。
* **Metric**：衡量路徑品質的數值（若為 Cost 越小越佳；若為 Speed 越大越佳）。
* **Interface**：決定採用該路由後，封包要從哪一個實體或邏輯連接埠（Port）送出。
* **Next-Hop Router**：下一個接收此封包的相鄰路由器 IP；若標示為 \`Local\`，表示目的主機就在該 Interface 直連的本地子網路上。

**2. 收到封包後的 3 階段路由決策流程（Ch08 P34–P51）**
* **前置檢查**：先檢查 IP 標頭 TTL 並減 1（若減為 0 則丟棄封包並回傳 ICMP Time Exceeded，防止路由迴圈）。
* **階段 1（Find All Row Matches）**：讀取封包 Destination IP，由第 1 列檢查至最後 1 列（必須檢查全部列，因可能有多筆符合），將 Destination IP 與每列的 Mask 做位元 AND 運算，若結果等於該列 Destination 值，則列為符合項目。
* **階段 2（Find the Best-Match Row）**：在所有符合列中，優先挑選「最長前綴匹配（Longest Match）」，即 Mask 中連續 \`1\` 最多者（例如 \`/24\` 優於 \`/16\`）。若出現平手（Tie），則比較 Metric 欄位（Cost 取小、Speed 取大）決定唯一最佳路徑。
* **階段 3（Send the Packet Back Out）**：從最佳列指定的 Interface 送出封包至 Next-Hop Router。若 Next-Hop 為 \`Local\`，代表已抵達目的主機所在網段，直接封裝成 Frame 送交該目的主機。

---

### (b) Router 與 Routing Protocol 的關聯（Ch09 P67–P68）
* Router 採網狀拓樸（Mesh），存在多條替代路徑。Router 執行封包轉送（Forwarding）時仰賴 Routing Table 的內容。
* **Dynamic Routing Protocol（動態路由協定，如內部閘道協定 OSPF、EIGRP，以及外部閘道協定 BGP）** 負責讓各 Router 彼此持續交換網路拓樸與路徑成本資訊，藉此**自動建立、維護並動態更新各自的 Routing Table**。當某條線路故障或新增子網路時，無須人工手動重設，Router 能自動收斂並改走替代路徑。

---

### (c) Router 是否需要 ARP 協定？（Ch08 P59–P63）
* **答案：需要。**
* **原因**：Routing Table 只能告訴 Router 下一跳設備（Next-Hop Router 或本地目的主機）的 **Layer 3 IP 位址**，無法提供該設備的 **Layer 2 資料鏈結層位址（MAC / EUI-48）**。當 Router 要把 IP 封包封裝成乙太網路訊框（Frame）由指定 Interface 送出時，必須先查詢本機 ARP Cache；若無紀錄，便在該介面子網路廣播 **ARP Request**，取得對方的 MAC 位址（ARP Response）並寫入 ARP Cache 後，才能完成 Frame 封裝並送出。`,
    commonMistakes:
      '常見扣分點：忘記寫「階段 1 必須檢查完 Routing Table 全部的列，不可找到第一筆就停止」；或漏寫 Next-Hop 為 Local 的處理方式；或未區分 Cost Metric（選小）與 Speed Metric（選大）。',
  },
  {
    id: 'essay-02',
    chapter: 'Ch10',
    examRefs: '106(Q4)、107(Q4)、104(Q1, Q4)',
    frequency: '3 / 9 份（106、107 連續完全同題）',
    title: 'WAN Core 三種替代技術比較：Leased Line、Carrier Ethernet 與 MPLS',
    prompt:
      'WAN core can be built by three alternative technologies: leased line, carrier Ethernet and MPLS. Please compare these alternatives in detail.\n（廣域網路核心可由 Leased Line、Carrier Ethernet 與 MPLS 三種技術建置，請詳細比較這三種方案；並舉出一個 MPLS 的實際應用例子。）',
    keyPoints: [
      '正確指出三者所屬層級：Leased Line（Layer 1）、Carrier Ethernet（Layer 2）、MPLS（Layer 3 / 實務常稱 Layer 2.5，Label 位於 Frame Header 與 IP Header 之間）',
      'Leased Line 特性：點對點專屬線路（如 T1/T3、SONET）、需 CSU/DSU、企業自行管理網路與設備（需人力）、多據點全網狀成本極高且頻寬調整不具彈性',
      'Carrier Ethernet 特性：電信商負責維運管理、沿用乙太網技術（IT 人員熟悉度高）、享經濟規模成本較低、提供高速與極高頻寬配置彈性（Speed Agility）、分為 E-Line 與 E-LAN',
      'MPLS 特性：先為同一流向建立 Label-Switched Path（LSP）並加上固定短標籤，核心路由器僅查 Label 表加速轉送且省 CPU；具備最強流量工程（Traffic Engineering）與最高 QoS，但價格亦最高',
      '實務混合部署與 MPLS 實際案例：因單一電信商涵蓋範圍與互通性限制，企業常混合採用三種技術；能舉出跨國企業同時傳輸 VoIP／視訊與檔案備份的 MPLS 優先權分流實例',
    ],
    modelAnswer: `### 一、 WAN Core 三種核心技術詳細比較（Ch10 P25–P47）

| 比較項目 | Leased Line（租用專線） | Carrier Ethernet（電信級乙太網路） | MPLS（多協定標籤交換） |
|---|---|---|---|
| **運作層級** | Layer 1（實體層，如 T1/E1、T3、SONET） | Layer 2（資料鏈結層，分 E-Line 與 E-LAN） | Layer 3（講義定位；Label 夾於 Frame 與 IP 標頭間） |
| **管理責任** | **企業自行管理**（需自行維護路由器與拓樸，耗費 IT 人力） | **電信商管理**（委外給 Carrier 維護交換核心） | **電信商管理**（由電信商執行端對端流量工程） |
| **技術原理** | 兩據點間拉設專屬點對點固定電路，各端需 CSU/DSU 介面。 | 將企業各據點乙太網路延伸連接至電信商核心雲端（POP）。 | 預先計算最佳路徑並指派 Label 編號（LSP），後續封包附帶短 Label，核心路由器只需快速查表轉送，不必逐封包重複執行 3 階段 IP 路由運算。 |
| **成本表現** | 整體總成本高（尤其多據點全網狀需 N(N-1)/2 條，且含企業人力）。 | **價格最具吸引力**（多用戶共享骨幹享經濟規模，且不需新學技術）。 | **每 Mbps 價格最高**（因高度流量工程與最高等級 SLA）。 |
| **頻寬彈性（Speed Agility）** | 差（固定階梯速率如 1.544 Mbps / 44.736 Mbps，升級耗時）。 | **極佳**（可快速隨需求調升頻寬，Rapid Provisioning）。 | 佳（可針對不同應用類別彈性配置頻寬）。 |
| **QoS 服務品質** | 頻寬獨佔、延遲穩定，但缺乏應用層級細部排程。 | 具備基本 QoS 與安全性，適合多據點高速互連。 | **最高等級 QoS**（支援精細流量工程，確保語音／視訊低延遲與低抖動）。 |

---

### 二、 實務部署策略（Ch10 P47）
單一電信商的 Carrier Ethernet 或 MPLS 未必涵蓋企業所有偏遠據點，且跨不同電信商串接容易遭遇互通性問題；因此大多數大型企業實務上會**混合使用 Leased Line、Carrier Ethernet 與 MPLS** 連接各據點。

---

### 三、 MPLS 實際應用例子（104 上 Q4）
某跨國科技公司在台灣總部、美國分公司與歐洲據點之間，同時傳輸即時 VoIP 網路電話、高畫質視訊會議與一般批次檔案備份。透過 MPLS 骨幹，邊緣路由器在封包前插入 MPLS Label，將 VoIP 與視訊流量分配至低延遲、低抖動的專屬高優先權 Label-Switched Path（LSP），將批次備份導入次要路徑；核心路由器僅需比對 Label 快速轉送，不僅大幅減輕路由器運算負荷，也能在網路尖峰期確保通話品質不中斷。`,
    commonMistakes:
      '常見扣分點：忘記寫出「MPLS 解決了傳統路由器每個封包都要重複執行 3 階段查表的效能問題」以及「MPLS Label 的位置在 Frame Header 與 IP Packet Header 之間」。',
  },
  {
    id: 'essay-03',
    chapter: 'Ch09',
    examRefs: '99(Q2)、100(Q4)、104(Q5, Q6)、106(Q3)',
    frequency: '4 / 9 份（44.4% 高頻核心）',
    title: 'VPN 功能與類型、IPsec（Transport vs. Tunnel Mode）與 SSL/TLS VPN 比較',
    prompt:
      '(1) 請說明 VPN 的核心功能與兩大類型（Remote Access vs. Site-to-Site）。\n(2) 請詳細說明 IPsec 的 Transport Mode 與 Tunnel Mode 之運作方式與差異。\n(3) 請比較 IPsec VPN 與 SSL/TLS VPN 的特性與優缺點。',
    keyPoints: [
      'VPN 核心功能：在不信任的公眾網路（Internet、無線網路）上透過密碼學保護通訊，提供機密性（Confidentiality）、身分認證（Authentication）與訊息完整性（Message Integrity）',
      'VPN 兩大類型：Remote Access VPN（遠端行動用戶連回企業 VPN Gateway）與 Site-to-Site VPN（兩據點 VPN Gateway 之間保護全部跨站流量）',
      'IPsec Transport Mode：端對端（Host-to-Host）保護，涵蓋網際網路與企業內部網路；安全性較佳，但每台主機均需安裝數位憑證與設定，建置成本高，且防火牆無法檢視內部加密流量',
      'IPsec Tunnel Mode：閘道對閘道（Gateway-to-Gateway），僅保護公眾 Internet（外部不信任網路）區段，原始 IP 封包完整加密並加上新 IP 標頭；僅兩端 Gateway 需設定與憑證，成本較低，但企業內部區段未受此通道加密',
      'IPsec vs. SSL/TLS 層級與保護範圍：IPsec 運作於 Layer 3，透明保護「所有」IP 應用程式（含傳輸層標頭與部分 IP 標頭），支援中央集中管理；SSL/TLS 運作於 Layer 4，內建於瀏覽器與郵件伺服器免額外成本，但僅能保護支援 SSL/TLS 的特定應用（如 Web / Email），且無法集中統一管控',
      'IPsec 透明性隱憂（Ch09 P65 講義補充）：因 IPsec 對上層透明，應用程式無法得知自己是否真的受到保護，故應用程式設計者常仍要求啟用 SSL/TLS 以確保端對端安全',
    ],
    modelAnswer: `### (1) VPN 的核心功能與兩大類型（Ch09 P50–P52）
* **核心功能**：VPN（Virtual Private Network）利用密碼學技術，在不可信的公眾網路（如 Internet 或公共 Wi-Fi）上建立私密保護通道，提供**機密性（Confidentiality）**、**身分認證（Authentication）** 與 **訊息完整性（Message Integrity）**。
* **兩大類型**：
  1. **Remote Access VPN（遠端存取 VPN）**：連接單一遠端行動使用者與企業據點的 VPN Gateway，保護出差或遠距員工的連線安全（可防範公共 Wi-Fi 的 Evil Twin 攻擊）。
  2. **Site-to-Site VPN（站點對站點 VPN）**：於兩個企業據點各部署 VPN Gateway，自動加密所有跨據點進出流量並於對端解密，保護兩站點之間的全部通訊。

---

### (2) IPsec Transport Mode 與 Tunnel Mode 詳細比較（Ch09 P54–P59）

| 比較構面 | Transport Mode（傳輸模式） | Tunnel Mode（通道模式） |
|---|---|---|
| **保護區段** | **Host-to-Host**，同時保護公眾 Internet 與企業內部網路（Site Networks）。 | **Gateway-to-Gateway**，僅保護兩端 VPN Gateway 之間的公眾不信任網路（不保護內部區網）。 |
| **封包封裝** | 僅加密 IP Payload（TCP/UDP 與應用資料），保留原始 IP Header。 | 將整個原始 IP 封包（含原始 IP Header）完整加密，外層再封裝一個**新的外部 IP Header**。 |
| **安全性** | **較佳**（全程主機對主機加密）；但缺點是企業防火牆無法檢視加密內容進行過濾。 | **次之**（企業內部明文傳輸，無法防範內部竊聽）；但外部僅見 Gateway IP，較能隱藏內部主機拓樸。 |
| **建置與管理成本** | **高**（企業內每一台通訊主機都必須設定 IPsec 與管理數位憑證）。 | **低**（僅需在兩端 IPsec Gateway 進行設定與維護憑證，內部主機完全免設定）。 |

---

### (3) IPsec VPN 與 SSL/TLS VPN 優缺點比較（Ch09 P62–P65）

| 比較項目 | IPsec VPN | SSL/TLS VPN |
|---|---|---|
| **標準組織與層級** | IETF，運作於 **Layer 3（網路層）** | IETF（原為 Netscape SSL），運作於 **Layer 4（傳輸層）** |
| **應用程式保護範圍** | **可透明保護任何 IP 應用程式**（含傳輸層標頭與部分 IP 標頭） | **僅能保護支援 SSL/TLS 的特定應用程式**（如瀏覽器 Web、Email） |
| **用戶端部署成本** | **高**（需額外安裝與維護用戶端軟體，跨作業系統與穿透 NAT 較複雜） | **極低或免成本**（標準瀏覽器與伺服器皆已內建，Clientless 易穿透防火牆） |
| **支援 VPN 類型** | Host-to-Host、Remote Access、Site-to-Site | 依標準主要為 Host-to-Host（實務亦廣泛用於 Web Remote Access） |
| **安全強度與集中管理** | 強度 **Excellent**；**支援中央集中管理**（Policy Server） | 強度 **Good**；**不支援中央集中統一管理** |
| **講義特別提醒（P65）** | 因保護對上層完全透明，應用程式無法確認自身是否正受保護。 | 應用程式設計者常直接強制要求 SSL/TLS，以確保端對端一定有加密。 |`,
    commonMistakes:
      '常見扣分點：將 SSL/TLS 誤寫為「能保護所有應用程式」；或未依照講義 P59 表格比較 Transport Mode 與 Tunnel Mode 在「安全性 vs. 成本」上的權衡。',
  },
  {
    id: 'essay-04',
    chapter: 'Ch06',
    examRefs: '100(Q2)、110(Q1)、97期中(Q3)、98期中(Q3)',
    frequency: '期末 2 次＋期中 2 次（累計 4 次，110 上占 20%）',
    title: '無線傳輸傳播問題（Wireless Propagation Problems）與展頻技術',
    prompt:
      '訊號透過無線傳輸會遇到哪些主要的 Propagation Problems（傳播問題）？請逐項詳細說明（含衰減公式與範例），並說明為何展頻技術（Spread Spectrum）能緩解這些問題（簡述兩種展頻技術）。',
    keyPoints: [
      '1. Electromagnetic Interference (EMI)：來自其他同頻段設備的不必要電磁波干擾',
      '2. Shadow Zones（Dead Spots，陰影區／死角）：訊號無法穿透障礙物造成的無訊號區，頻率越高越嚴重',
      '3. Inverse Square Law Attenuation（平方反比衰減）：訊號以球面擴散，強度與距離平方成反比 S2 = S1 * (r1/r2)^2（距離加倍、強度剩 1/4）',
      '4. Absorptive Attenuation（吸收性衰減）：訊號在傳播過程中被空氣、水氣、植物等吸收而減弱（與陰影區不同，且頻率越高越嚴重）',
      '5. Multipath Interference（多重路徑干擾）：WLAN 頻段最嚴重的問題，直接波與反射波因路徑差產生相位差（In-phase 增強、Out-of-phase 互相抵消歸零）',
      '展頻技術（Spread Spectrum）：法規強制於 2.4/5 GHz 採用，目的為降低傳播問題（特別是多重路徑干擾），而非用於 WLAN 安全加密；包含 FHSS（跳頻展頻）與 DSSS（直接序列展頻）',
    ],
    modelAnswer: `### 一、 無線傳輸五大傳播問題（Ch06 P11–P19）

1. **Inverse Square Law Attenuation（平方反比定律衰減）**
   * 無線電波以球面（Sphere）向外發散，單位面積接收到的訊號功率 $S$ 與距離 $r$ 的平方成反比：$S_2 = S_1 \\times (r_1 / r_2)^2$。
   * 距離每增為 2 倍，訊號強度降至原本的 $1/4$。例如 10 m 處訊號強度為 9 mW，移動至 30 m 處僅剩 $9 \\times (10/30)^2 = 1\\text{ mW}$。
2. **Absorptive Attenuation（吸收性衰減）**
   * 訊號穿過大氣中的空氣、水氣、雨水或植被時能量被吸收而減弱（屬於另一種衰減形式，不同於陰影區）。頻率越高、戶外長距離傳送時越嚴重。
3. **Shadow Zones / Dead Spots（陰影區／訊號死角）**
   * 訊號受金屬、厚牆或建築物等障礙物阻擋無法穿透，在後方形成死角。隨著頻率升高（如 5 GHz 相較於 2.4 GHz），死角問題更加惡化。
4. **Multipath Interference（多重路徑干擾）**
   * **WLAN 頻段中最嚴重的傳播問題**。直接傳送的訊號與經由牆壁、天花板反射的訊號沿不同路徑抵達接收端：若兩波同相（In-phase）會互相增強；若反相（Out-of-phase）則會互相抵消導致訊號歸零。
5. **Electromagnetic Interference, EMI（電磁干擾）**
   * 鄰近其他裝置（如微波爐、無線電話、同頻道 AP）在相同頻率發射多餘能量，與目標通訊訊號互相干擾。

*(講義 Recap 提示：上述包含 **兩種衰減形式**［平方反比、吸收性衰減］，以及 **兩種隨頻率升高而惡化的問題**［陰影區、吸收性衰減］。)*

---

### 二、 展頻技術（Spread Spectrum）與兩項代表技術（Ch06 P36、P82–P84）
* **作用與觀念**：在 2.4 GHz 與 5 GHz 頻段中依法規必須使用展頻技術。雖然展頻佔用較寬頻道，但能大幅降低傳播問題（**特別是對抗 Multipath Interference**）。注意：在 WLAN 中，展頻並**非**用來提供資安加密。
* **兩項展頻技術**：
  1. **FHSS（Frequency-Hopping Spread Spectrum，跳頻展頻）**：收發雙方依同步的偽隨機序列，在多個頻率頻道間快速切換傳輸，避開受干擾或衰退的特定頻率。
  2. **DSSS（Direct Sequence Spread Spectrum，直接序列展頻）**：將原本代表 0 或 1 的窄頻位元透過高速偽隨機碼（Chipping Code）展開為高頻寬、低功率的訊號，即使部分頻段受干擾，接收端仍可還原原始資料。`,
    commonMistakes:
      '常見扣分點：把 Absorptive Attenuation 與 Shadow Zones 混為一談；或誤以為展頻在 WLAN 中主要是為了資料加密安全（Ch06 P36 明確強調 NOT used for security in WLANs）。',
  },
  {
    id: 'essay-05',
    chapter: 'Ch10',
    examRefs: '99(Q1)、107(Q3)',
    frequency: '2 / 9 份（22.2%）',
    title: 'Last Mile Problem（最後一哩問題）與有線／無線存取實例',
    prompt:
      '對於今日的電信業者來說，「Last Mile Service」非常關鍵。請說明何謂「Last Mile Problem」？它是否是一大問題？並列出三種有線（Wired）與三種無線（Wireless）存取服務，扼要說明其特點。',
    keyPoints: [
      'Last Mile 定義：電信商本地機房（End Office / POP）到個別家庭或中小企業用戶端點之間的最後一段存取線路（Local Loop / Access Line）',
      '為何是一大問題：每戶皆須獨立施工佈線（挖路、穿牆、跨房地產權），建置成本極高且無法由多戶平攤；既有銅線造成頻寬瓶頸；既有電信商壟斷銅線形成競爭障礙',
      '三種有線存取服務：ADSL/VDSL（利用既有 1-pair 電話銅線免重拉線成本低、非對稱、受距離限制）、Cable Modem（利用同軸電纜、頻寬較高但社區共享匯流排尖峰降速）、FTTH/FTTB 光纖（頻寬最高且抗干擾、但鋪設成本最昂貴）',
      '三種無線存取服務：Cellular 行動通訊 4G/5G（透過 Cell 與 Channel Reuse 服務大量用戶、免拉線具行動性，但受車速／人數／室內遮蔽影響）、WiMAX／固定無線微波（大範圍都會無線寬頻、適合難佈線區域）、衛星寬頻 Satellite（覆蓋全球偏遠山區海域，但傳統同步衛星延遲高且受天候影響）',
    ],
    modelAnswer: `### 一、 何謂「Last Mile Problem」？是否為一大問題？
**是的，最後一哩是電信網路建置中最棘手的成本與頻寬瓶頸。**
* **定義**：從電信商端局機房（End Office / POP）連接至每一戶家庭或中小企業建築物內的最後一段存取線路（Access Line / Local Loop）。
* **三大成因**：
  1. **單戶成本極高且難以分攤**：骨幹光纖雖貴，但由數十萬名用戶共同分攤；最後一哩卻必須逐戶開挖路面與室內佈線，資本支出全由單一用戶承擔，回收期極長。
  2. **既有線路頻寬瓶頸**：核心骨幹早已全面光纖化，但多數用戶家中仍沿用早期為語音設計的 1-pair 雙絞銅線，限制整體上網速度。
  3. **既有業者線路獨佔**：傳統固網電信掌握既有本地迴路，新進業者重新鋪設最後一哩門檻過高。

---

### 二、 三種有線最後一哩服務（Wired Last Mile Services）（Ch10 P7–P11）
1. **ADSL / VDSL（xDSL 數位用戶迴路）**：直接利用既有 1-pair 語音等級電話線（Local Loop）搭配機房端 DSLAM 提供寬頻，無須重新拉線故價格低廉；下載速率高於上傳（非對稱），但距離機房越遠速率衰減越嚴重。
2. **Cable Modem（有線電視纜線數據機）**：透過有線電視同軸電纜（搭配光纖骨幹 HFC）提供雙向資料服務，下載頻寬通常高於傳統 ADSL；但因屬鄰里共享匯流排架構，尖峰時段同時上網用戶增加會稀釋個人頻寬。
3. **FTTH / FTTB（光纖到府／到大樓）**：直接將光纖拉入大樓或住家，提供極高速（數百 Mbps 至數 Gbps）、低延遲與抗電磁干擾特性，惟初期施工與佈線成本最高。

---

### 三、 三種無線存取服務（Wireless Access Services）（Ch10 P14–P21）
1. **Cellular 行動通訊網路（3G / 4G LTE / 5G FWA）**：將服務區域劃分為多個 Cell，透過 **Channel Reuse（頻道重複使用）** 與 **Handoff（換手，由 MTSO 協調）** 提供廣域無線連線與行動性，免去實體佈線；但實際吞吐量遠低於標稱速率，易受同時連線人數、移動速度（乘車）、距離與建築物穿透衰減影響。
2. **固定無線寬頻（Fixed Wireless / WiMAX 802.16）**：利用區域基地台以無線微波點對多點覆蓋數公里範圍，適用於拉設光纖或銅線成本過高的郊區與園區。
3. **衛星寬頻（Satellite Broadband）**：利用同步軌道（GEO）或低軌衛星（LEO）提供無死角覆蓋，可解決高山、離島、海域等極端偏遠地區的最後一哩問題；缺點為終端設備費用較高、易受雨衰影響，且傳統 GEO 衛星往返延遲高。`,
    commonMistakes:
      '常見扣分點：107 上題幹特別問「是否是一大問題」，作答時第一句務必先明確表態並說明「骨幹可分攤 vs. 最後一哩單戶負擔」的經濟結構差異。',
  },
  {
    id: 'essay-06',
    chapter: 'Ch11',
    examRefs: '104(Q3)、未標年(Q3)',
    frequency: '2 / 9 份（22.2%，另 106 是非題考 2 題）',
    title: 'Client/Server 與 P2P 優缺點比較，以及 Skype 運作原理',
    prompt:
      '請比較 Client/Server 與 Peer-to-Peer（P2P）架構之間的優缺點；並說明 Skype 的運作原理，為何 Skype 會被認為是運用 P2P 技術達成的應用？',
    keyPoints: [
      'Client/Server 優點：中央集中控管（Central Control），便於管理安全性、資料一致性、備份與高可用性',
      'Client/Server 缺點：單點故障風險（中央伺服器掛掉即全系統癱瘓）、未善用大量終端電腦閒置算力、擴充伺服器與頻寬成本高',
      'P2P 優點：善用終端 PC 成長的運算與頻寬資源、無單點故障、成本低且具高度擴充性（加入節點越多整體資源越多）',
      'P2P 缺點：Transient Presence（暫時性存在，電腦隨時開關機不穩定）、End-User Freedom（使用者自由度過高缺乏中央控管，衍生資安與治理風險）',
      'Skype 運作三角色：集中式 Login Server（僅做帳號登入驗證）、分散式 Supernodes（挑選高頻寬具公有 IP 的一般用戶電腦維護目錄索引並協助 NAT 中繼）、Ordinary Nodes（一般使用者直接 P2P 建立語音／視訊連線）',
      '為何屬於 P2P：雖然登入驗證採集中伺服器（混合式 P2P），但最耗費資源的核心任務（尋找通話對象目錄、NAT 中繼與實際媒體串流傳輸）皆由終端節點彼此點對點完成',
    ],
    modelAnswer: `### 一、 Client/Server 與 P2P 架構優缺點比較（Ch11 P9–P20）

| 比較項目 | Client/Server（主從式） | Peer-to-Peer（P2P 點對點） |
|---|---|---|
| **運作方式** | 伺服器集中提供服務，用戶端僅發送請求。 | 各節點（Peer）兼具用戶端與伺服器雙重角色，彼此直接提供服務；伺服器不使用或僅負責次要輔助任務。 |
| **主要優點** | 1. **集中控管（Central Control）**：便於實施資安政策、權限管控、資料備份與一致維護。<br>2. 伺服器專業維運，在線穩定度高。 | 1. **高度擴充與低伺服器成本**：善用個人電腦日益強大的閒置算力與頻寬。<br>2. **無單點故障**：個別節點離線不會導致整體服務中斷。 |
| **主要缺點** | 1. **單點故障與效能瓶頸**：中央伺服器當機即全系統停擺。<br>2. 隨用戶成長須投入高昂伺服器與骨幹頻寬成本。 | 1. **Transient Presence（暫時性存在）**：用戶電腦隨時關機離線，服務與資源穩定度低。<br>2. **End-User Freedom（使用者自由度高）**：缺乏中央管理，容易引發資安漏洞、惡意程式與管理難題。 |

---

### 二、 Skype 的運作原理（Hybrid P2P 混合式架構）
1. **Login Server（登入伺服器）**：系統中**唯一集中控制**的元件，僅負責帳號密碼驗證與確保使用者名稱唯一性。
2. **Supernodes（超級節點）**：由系統自動挑選**具備高頻寬、強運算能力、具公有 IP（非位於嚴格防火牆／NAT 後）且長時間在線的一般使用者電腦**擔任，共同組成覆蓋網路，維護分散式使用者目錄（誰在線上及 IP 位址），並為位於 NAT 後的用戶充當中繼節點（Relay）。
3. **Ordinary Nodes（一般節點）**：一般使用者的終端設備。登入後會連上鄰近的 Supernode 註冊狀態；發起通話時向 Supernode 查詢受話方位置，取得位置後即與對方建立**直接的點對點（P2P）加密語音／視訊連線**（僅在雙方皆受 NAT 阻擋時透過第三方 Supernode 中繼）。

---

### 三、 為何 Skype 被歸類為 P2P 技術應用？
依據 Ch11 P9 定義，P2P 系統允許「完全不使用伺服器，或僅將伺服器用於輔助性次要任務」。Skype 雖然使用集中式 Login Server 進行身分登入驗證，但真正決定系統運作與耗費大量頻寬的**核心功能（分散式目錄查詢、NAT 穿透中繼與實際通話資料傳輸）完全依賴終端使用者的 Supernodes 與 Ordinary Nodes 彼此點對點完成**，因此屬於典型的混合式 P2P 應用。`,
    commonMistakes:
      '常見扣分點：忘記點出 Panko 課本強調的兩大 P2P 英文專有缺點「Transient Presence」與「End-User Freedom」。',
  },
  {
    id: 'essay-07',
    chapter: 'Ch10',
    examRefs: '99(Q2)、100(Q1)',
    frequency: '2 / 9 份（22.2%）',
    title: 'PSDN 定義、與專線比較之優勢，以及成長最快的技術與 Layer 3 WAN 特性',
    prompt:
      '(1) 請說明何謂 PSDN（Packet Switched Data Network）？與租用專線（Leased Line）相比較，其對企業有何好處？\n(2) 課本上提到使用率成長最高的技術（Metro / Carrier Ethernet）其特性為何？\n(3) 請簡要說明兩種 Layer 3 WAN 技術的特性：Carrier IP Network 與 VPN。',
    keyPoints: [
      'PSDN 定義：由電信商建置維運的共用封包交換資料網路（如歷史的 X.25、Frame Relay、ATM 與現代的 Carrier/Metro Ethernet），企業僅需拉一條線連到最近的電信機房 POP，將核心交換網路當作 Cloud 委外管理',
      '與專線比較優勢：多用戶共享骨幹享經濟規模大幅降低成本、多據點不需 N(N-1)/2 條專線、減少企業自行管理複雜交換設備的負擔',
      '成長最高技術（Metro / Carrier Ethernet）：低成本、企業網管人員對 Ethernet 極為熟悉免額外學習、提供高速傳輸、極佳頻寬彈性（Speed Agility / Rapid Provisioning）',
      'Carrier IP Network（含 MPLS）：電信商私有專屬 IP 骨幹，不經公眾 Internet 存取點，兼顧安全性與嚴格 QoS 保證',
      'VPN：直接利用廉價公眾 Internet 傳送，由邊界 VPN Gateway 加密保護，成本遠低於專屬網路但缺乏公眾網路端對端 QoS 保證',
    ],
    modelAnswer: `### (1) 何謂 PSDN 及其相較於專線（Leased Line）的好處
* **定義**：PSDN（Packet Switched Data Network，封包交換資料網路）是電信商提供的共享式廣域封包交換服務（歷史技術包含 X.25、Frame Relay、ATM，現代主流為 Metro / Carrier Ethernet）。企業不需要了解電信商核心內部的交換機與骨幹線路拓樸（常以 Cloud 雲朵表示），每個據點只需拉一條存取線連至電信商最近的 **POP（Point of Presence）** 即可與所有其他據點互連。
* **相較專線的好處**：
  1. **顯著降低成本（經濟規模）**：多企業共同分攤核心骨幹與交換設備成本；若 4 個據點互連，全網狀專線需 6 條專線（公式 $N(N-1)/2$），PSDN 則僅需 4 條短距離存取線連至 POP。
  2. **委外簡化管理**：交換與容錯維運全權由電信商處理，企業免去龐大網管人力。
  3. **擴充性高**：新增分公司據點只需新拉 1 條線至 POP，不需與既有各據點兩兩拉專線。

---

### (2) 成長最快的技術：Metro / Carrier Ethernet 特性（Ch10 P34–P37）
1. **成本低廉**：受益於乙太網路硬體普及與共用骨幹經濟規模。
2. **高度技術熟悉度**：企業 IT 人員早已精通 LAN 的 Ethernet，無須重新學習 Frame Relay 或 ATM 等冷門協定。
3. **高速率與極高頻寬彈性（Speed Agility）**：可提供從數 Mbps 到數 Gbps 的細粒度速率，且能快速依業務需求線上調整（Rapid Provisioning）。
4. 支援點對點（E-Line）與多點對多點（E-LAN）服務，具良好 QoS 與安全性。

---

### (3) 兩種 Layer 3 WAN 技術特性
1. **Carrier IP Network（搭配 MPLS）**：電信商以內部專屬 IP 骨幹提供服務，不經過公眾 Internet 交換中心，透過 MPLS 流量工程提供高安全性與嚴格 QoS 品質保證。
2. **Internet VPN**：直接在低成本的公眾 Internet 上運作，透過兩端 VPN Gateway 進行加密與認證以保護企業據點間或遠端員工的資料機密性，成本極低，但受限於公眾網際網路特性，無法保證端對端 QoS。`,
  },
  {
    id: 'essay-08',
    chapter: 'Ch08',
    examRefs: '95(Q6)、98(Q6)',
    frequency: '2 / 9 份（22.2%，且 115 補充教材 P2–P4 重點強調）',
    title: '子網路遮罩（Subnet Mask）、預設閘道（Default Gateway）與 DNS Server 功用及設錯影響',
    prompt:
      '請闡述設定子網路遮罩（Subnet Mask）、預設閘道（Default Gateway）與 DNS Server 的目的與功用，並詳細說明當子網路遮罩或預設閘道設定錯誤時，會帶來什麼具體影響？',
    keyPoints: [
      'Subnet Mask 功用：切分 IP 的 Network/Subnet ID 與 Host ID；供發送端主機透過位元 AND 運算判斷目的 IP 是否位於同一本地子網路（進而決定直接區域傳送或交給預設閘道）',
      'Subnet Mask 設錯影響：若設得過寬（如原 /26 誤設 /24），主機會把鄰近其他子網路誤判為同一網段，直接發送 ARP 而不送交預設閘道，造成無法連通鄰近子網路；若設得過窄，則會將同網段主機誤送給預設閘道導致通訊異常',
      'Default Gateway 功用：指定本地子網路連接外部網路的 Router 介面 IP，負責接收並轉送所有目的地不在本地網段的封包',
      'Default Gateway 設錯影響：主機仍可與同一子網路（同網段）內的主機通訊，但完全無法與外部網際網路或其他子網路通訊（若實體網路有多台 Router 而指錯，則僅能連通部分遠端網路）',
      'DNS Server 功用：將人類輸入的網域名稱解析為 IP 位址；設錯時直接用 IP 仍可連線，但輸入網址將無法連線',
    ],
    modelAnswer: `### 一、 Subnet Mask（子網路遮罩）（Ch08 補充教材 P2–P4）
* **功用**：將 32-bit IP 位址區分為網路部（Network/Subnet ID）與主機部（Host ID）。對發送端主機而言，系統會將「自身 IP」與「目的 IP」分別與 Subnet Mask 做位元 AND 運算，藉以**判斷目的主機是否位於同一個本地子網路**，進而決定要直接於區網傳送，或交給預設閘道往外轉送。
* **設定錯誤的影響**：
  1. **遮罩設錯導致範圍過大（例如實際切為 4 個子網路 \`/26\`，卻誤用預設 \`/24\`）**：主機無法分辨鄰近其他子網路其實不在自己的網段內，因此不會把封包交給預設閘道，而是直接在本機網段發送 ARP，導致**無法與部分鄰近子網路通訊**（但發往明顯在網段外的遠端網際網路仍會走預設閘道而可通）。
  2. **遮罩設錯導致範圍過小**：主機會將同一網段內的其他主機誤判為外部網路，強制將封包送往預設閘道，造成同網段通訊異常或中斷。

---

### 二、 Default Gateway（預設閘道）
* **功用**：本地子網路通往外部網路的出口路由器（Router）介面 IP。當主機透過子網路遮罩判斷目的位址不屬於本地網段時，所有封包都會先交由 Default Gateway 進行路由轉送。
* **設定錯誤的影響**：主機**依然可以與同一個本地子網路內的其他電腦正常通訊**（不需經過 Router），但**完全無法與遠端網路或其他子網路的主機通訊**（封包出不去）。若單一實體網路有多台 Router 但指向錯誤 Router，則僅能連通部分遠端網段。

---

### 三、 DNS Server（網域名稱伺服器）
* **功用**：負責將使用者輸入的網域名稱（如 \`www.ncu.edu.tw\`）解析為底層路由所需的 IP 位址（正解）。
* **設定錯誤的影響**：底層 IP 路由並未中斷（直接輸入 IP 位址或執行 \`ping IP\` 仍可通），但所有透過網域名稱存取的網頁與應用程式均會因名稱解析失敗而無法連線。`,
  },
  {
    id: 'essay-09',
    chapter: 'Ch09',
    examRefs: '110(Q3)',
    frequency: '1 / 9 份（110 上最新獨立申論題 10%）',
    title: 'DNS 正解（Forward Lookup）與反解（Reverse Lookup）的定義與用途',
    prompt: '請詳細說明 DNS 的「正解」與「反解」分別是什麼？各有什麼實務用途？',
    keyPoints: [
      '正解（Forward Lookup）：將主機名稱／網域名稱（FQDN）解析轉換為對應的 IP 位址（使用 A 記錄對應 IPv4、AAAA 記錄對應 IPv6）',
      '正解用途：一般上網瀏覽、收發信件、API 連線時，讓使用者無須背誦 IP 即可透過易記網址找到目標伺服器，並可搭配 CDN（如 Akamai DNS Hook）導向最近節點',
      '反解（Reverse Lookup）：透過已知的 IP 位址反查出對應的主機名稱／網域名稱（使用 PTR 記錄，透過 in-addr.arpa / ip6.arpa 網域查詢）',
      '反解用途 1（反垃圾郵件 Anti-Spam）：收信郵件伺服器驗證寄信端 IP 是否有合法 PTR 記錄且與宣告網域一致，藉以阻擋偽造垃圾信件',
      '反解用途 2（資安稽核與日誌分析）：將防火牆、IDS 與伺服器 Log 中的大量純數字 IP 轉為可讀主機名稱以追蹤異常來源',
      '反解用途 3（網路除錯與路由診斷）：搭配 traceroute / nslookup 辨識沿途各跳路由器所屬電信商與地理位置',
    ],
    modelAnswer: `### 一、 DNS 正解（Forward Lookup）
* **定義**：將人類可讀的**網域名稱／主機名稱（FQDN，如 \`www.ncu.edu.tw\`）轉換為對應的 IP 位址**。在 DNS 資料庫中，IPv4 對應 **A 記錄**，IPv6 對應 **AAAA 記錄**。
* **實務用途**：
  1. **日常網路存取**：使用者只需輸入好記的網址，由本機向 Local DNS Server 發出查詢（若無快取再往 Root / TLD / Authoritative DNS 查詢），取得 IP 後進行通訊。
  2. **負載平衡與 CDN 加速（Ch09 P36–P38）**：大型網站與 CDN（如 Akamai）透過權威 DNS 正解機制，依據使用者所在位置動態回傳距離最近的快取伺服器 IP。

---

### 二、 DNS 反解（Reverse Lookup）
* **定義**：與正解相反，輸入**已知的 IP 位址，反查出其對應的合法主機名稱／網域名稱**。實作上使用 **PTR（Pointer）記錄**，將 IP 反轉後查詢特殊網域（IPv4 為 \`in-addr.arpa\`，IPv6 為 \`ip6.arpa\`）。
* **實務用途**：
  1. **電子郵件防垃圾信驗證（Anti-Spam）**：收信伺服器收到信件時，會對寄信來源 IP 進行反解（甚至進行 FCrDNS 正反解交叉驗證），若該 IP 無合法 PTR 記錄或與寄件伺服器宣告名稱不符，常直接標記為垃圾信或拒收。
  2. **資安稽核與系統日誌（Log）分析**：將防火牆、入侵偵測系統（IDS）或網站記錄檔中的大量來源 IP 轉譯為主機網域名稱，協助管理員快速判讀流量歸屬與異常入侵者。
  3. **網路偵錯與路由追蹤**：執行 \`traceroute\` 時，系統自動對沿途各跳路由器 IP 進行反解，以顯示各節點所屬 ISP 與所在機房位置。`,
  },
  {
    id: 'essay-10',
    chapter: 'Other',
    examRefs: '95(Q5)、99(Q5)',
    frequency: '2 / 9 份（22.2%）',
    title: '網路管理與偵錯工具（Wireshark 以外）',
    prompt:
      '日常生活中我們常需要應用各種軟體工具來解決上網與維運問題。除了 Wireshark 以外，請列舉 2 至 3 種與網路管理（包含網路偵錯／診斷）有關的工具程式，並分別扼要說明其功能。',
    keyPoints: [
      'ping（ICMP Echo Request/Reply）：測試目標主機是否存活、連通性與往返延遲（RTT）、封包遺失率',
      'traceroute / tracert：遞增 TTL 收集沿途路由器的 ICMP Time Exceeded 訊息，定位封包經過的每一跳路由器與斷線／高延遲瓶頸區段',
      'nslookup / dig：專門診斷 DNS 伺服器解析是否正常（查詢 A、MX、PTR 等記錄），區分網路故障屬 IP 路由或 DNS 問題',
      'netstat / ipconfig：檢視本機網路組態（IP、遮罩、閘道、DNS）或監控目前 TCP/UDP 連線、監聽埠與本機路由表',
      '專業 SNMP 視覺化網管工具（如 WhatsUp Gold、PRTG、Cisco Network Assistant）：集中監控交換器／路由器頻寬使用率、錯誤封包數、CPU 負載與異常告警（Trap）',
    ],
    modelAnswer: `以下列出除 Wireshark 外，實務最常用的 4 類網路管理與偵錯工具（考試任選 2 至 3 種詳述即可）：

1. **\`ping\`（網路連通性與延遲測試工具，Ch09 P74–P75）**
   * **原理與功能**：基於 ICMP 協定發送 Echo Request 並等待目標主機回傳 Echo Reply。用於快速驗證目標主機是否存活、雙向網路是否連通，並量測往返延遲時間（Round-Trip Latency, RTT）與封包遺失率。
2. **\`traceroute\` / \`tracert\`（路由路徑追蹤與斷點定位工具，Ch09 P78）**
   * **原理與功能**：透過依序發送 TTL = 1, 2, 3... 的探測封包，誘發沿途每一台路由器回傳 ICMP Time Exceeded 訊息，完整列出封包從起點到終點經過的所有路由器與每段延遲，精準隔離斷線區段或頻寬瓶頸。
3. **\`nslookup\` / \`dig\`（DNS 解析診斷工具）**
   * **原理與功能**：直接向指定 DNS 伺服器查詢網域正解（A/AAAA）、反解（PTR）與郵件記錄（MX），協助網管區分「無法開啟網頁」是底層 IP 路由中斷，抑或是 DNS 解析失敗。
4. **專業 SNMP 視覺化網管工具（如 WhatsUp Gold、Cisco Network Assistant，Ch09 P47–P48）**
   * **原理與功能**：透過 SNMP 協定（Get/Set 指令與 Trap 告警）定期向企業內路由器與交換器的 Agent 收集 MIB 資訊，並視覺化呈現拓樸圖、介面頻寬使用率、封包丟棄數（Discards）、設備 CPU／記憶體負載與異常即時告警。`,
  },
  {
    id: 'essay-11',
    chapter: 'Other',
    examRefs: '95(Q3)、99(Q3)',
    frequency: '2 / 9 份（22.2%）',
    title: 'Ethernet Switch、Router 與 Layer 3 Switch 的核心差異',
    prompt:
      '(1) Ethernet Switch 跟 Router 有什麼最大的差別？\n(2) 請說明 Router 和 Layer 3 Switch 有何不同？',
    keyPoints: [
      'Ethernet Switch vs. Router（層級與位址）：Switch 運作於 Layer 2 查 MAC 位址（Switch Table 每一列對應單一 MAC）；Router 運作於 Layer 3 查 IP 位址（Routing Table 每一列對應一段 IP Range）',
      'Ethernet Switch vs. Router（拓樸與決策）：Switch 採階層樹狀（Hierarchy），點對點只有單一輸出埠；Router 採網狀（Mesh），存在多條替代路徑，須執行最長前綴匹配與 Metric 決策',
      'Ethernet Switch vs. Router（廣播網域）：Router 可切分廣播網域防止廣播風暴與跨網段 Sniffing，Switch 不切分廣播網域',
      'Router vs. Layer 3 Switch（實作與效能）：傳統 Router 主要以軟體與 CPU 處理複雜路由與 WAN 介面，彈性高但封包轉送較慢；Layer 3 Switch 以專屬硬體晶片（ASIC）加速 IP 路由運算，結合高密度乙太網埠，線速轉送效能極高',
      'Router vs. Layer 3 Switch（適用場景）：Layer 3 Switch 專用於企業內部高速 LAN / VLAN 間路由；傳統 Router 適用於企業邊界連接多種 WAN 介面、NAT、VPN 與大型 BGP 路由表',
    ],
    modelAnswer: `### (1) Ethernet Switch 與 Router 的最大差別（Ch08 P25–P30）
1. **運作層級與查表對象**：
   * **Ethernet Switch** 運作於 **Layer 2（資料鏈結層）**，其 Switching Table 的每一列規則是針對**單一特定 MAC 位址**。
   * **Router** 運作於 **Layer 3（網路層）**，其 Routing Table 的每一列規則是針對**一段 IP 位址範圍（Network / Subnet）**。
2. **網路拓樸與路由複雜度**：
   * **Switch** 採**階層式樹狀拓樸（Hierarchy）**，到任一目的主機只有唯一一條邏輯路徑與唯一輸出埠，查表單純且迅速（須靠 STP/RSTP 防止迴圈）。
   * **Router** 採**網狀拓樸（Mesh）**，到目的地可能有多條替代路徑，路由表中可能有多列同時符合，必須執行 3 階段最長前綴匹配與 Metric 決策。
3. **廣播網域隔離**：Router 會阻隔並切分廣播網域（Broadcast Domain），有效防止廣播封包在全網流竄並提升安全性；Switch 則會轉送廣播訊框。

---

### (2) Router 與 Layer 3 Switch 的不同
1. **硬體與軟體實作架構**：傳統 Router 多由通用 CPU 搭配軟體執行複雜路由協定、安全過濾與各式 WAN 封裝；**Layer 3 Switch（又稱 IP Switch / Switch Router）** 則將 IP 標頭解析與轉送邏輯固化於**專屬硬體晶片（ASIC）** 中，以硬體線速執行轉送。
2. **連接埠密度與效能**：Layer 3 Switch 提供數十至上百個高速乙太網路埠，轉送效能可達每秒數百萬封包（Mpps）以上，遠高於同價位傳統 Router。
3. **應用定位**：Layer 3 Switch 主攻**企業內部高速區域網路骨幹與跨 VLAN 路由**；傳統 Router 則具備豐富的 WAN 介面與進階功能（NAT、IPsec VPN、複雜 QoS、完整網際網路 BGP 表），適合部署於**企業網路邊界**。`,
  },
  {
    id: 'essay-12',
    chapter: 'Other',
    examRefs: '95(Q4)、98(Q5)、99(Q4)',
    frequency: '3 / 9 份（早期 95–99 上連考）',
    title: '資安規劃核心：Security Planning 四原則、Plan-Protect-Response 與 AAA',
    prompt:
      '(1) 請詳述 Security Planning 的四個核心原則。\n(2) 請說明 Plan-Protect-Response Cycle 的三個階段。\n(3) 請詳細說明 Access Control Planning 中「AAA Protection」的意義。',
    keyPoints: [
      'Security Planning 四原則：Risk Analysis（風險分析，平衡威脅成本與防護成本）、Comprehensive Security（全面性安全，關閉所有攻擊途徑）、Defense in Depth（縱深防禦，多層防護避免單點失效即淪陷）、Minimum Permissions（最小權限原則）',
      'Plan-Protect-Response Cycle：Plan（風險評估與制定政策架構）-> Protect（落實技術與管理防護）-> Response（事件偵測、隔離、復原與事後檢討回饋至下一輪 Plan）',
      'AAA 之 Authentication（身分認證）：驗證使用者真實身分（所知密碼、所有憑證、所屬生物特徵）',
      'AAA 之 Authorization（授權控管）：通過認證後決定該使用者可存取哪些資源與權限',
      'AAA 之 Auditing / Accounting（稽核與記帳）：完整記錄存取行為與異常日誌，供事後追蹤、合規稽核與計費',
    ],
    modelAnswer: `### (1) Security Planning 的四大原則（98 上 Q5）
1. **Risk Analysis（風險分析）**：資安無法追求無上限成本的絕對安全，必須在「威脅發生預期損失（威脅成本）」與「防禦投入花費（防護成本）」間取得最佳平衡。
2. **Comprehensive Security（全面性安全）**：攻擊者往往由最弱環節突破，組織必須全面盤點並封堵所有潛在攻擊面（包含實體、網路、主機、無線端點與人員）。
3. **Defense in Depth（縱深防禦）**：部署多層重疊的安全防線（例如外部防火牆、IDS/IPS、端點認證 802.1X、加密與資料庫權限控管），確保即使單一層防護失效，攻擊仍會被內層攔截。
4. **Minimum Permissions（最小權限原則）**：僅賦予每位使用者與系統程式完成工作所需的最低限度存取權限，限縮內部濫權或帳號遭竊的危害範圍。

---

### (2) Plan-Protect-Response Cycle（95 上 Q4）
資訊安全是持續迭代的動態循環：
1. **Plan（規劃）**：識別重要資產與威脅、進行風險評估、訂定安全政策與設計防禦架構及應變流程。
2. **Protect（防護）**：部署防火牆、802.11i、VPN、修補漏洞與進行人員教育訓練，主動降低入侵機率。
3. **Response（應變）**：當攻擊突破防線時，快速偵測告警、隔離受害主機、清除威脅與系統復原，並將事後鑑識結果回饋至 **Plan** 階段持續補強。

---

### (3) Access Control 中的 AAA Protection（99 上 Q4）
1. **Authentication（身分認證）**：證明使用者的真實身分（例如透過帳號密碼、數位憑證或生物特徵）。
2. **Authorization（授權）**：認證成功後，依據權限規則決定該使用者能存取哪些資源及執行哪些操作（讀、寫、修改）。
3. **Auditing / Accounting（稽核／記帳）**：留下完整不可否認的存取紀錄（登入時間、來源 IP、存取物件與失敗嘗試），支援事後資安調查、合規稽核與資源計費。`,
  },
  {
    id: 'essay-13',
    chapter: 'Ch10',
    examRefs: '98(Q1)、98(Q2)、98(Q4)',
    frequency: '1 / 9 份（98 上獨考三題彙整）',
    title: 'Triple Play 與 Backhaul Issue、WAN 三層演進、Traffic Shaping',
    prompt:
      '(1) 什麼是 Triple Play？為達成 Triple Play 所造成的 Backhaul Issue 為何？\n(2) WAN 有哪三層服務？其內容各為何？為何會有這樣的演進？\n(3) Traffic Shaping 是什麼？與網管有什麼關係？除 Compression 外還有哪些 WAN 最佳化／流量整形方式？',
    keyPoints: [
      'Triple Play：透過單一寬頻接入網路，同時向用戶提供語音（Voice）、高速上網資料（Data）與數位電視／視訊（Video）三網合一服務',
      'Backhaul Issue：當用戶端最後一哩頻寬大幅提升以支援高畫質影音時，匯聚各機房／基地台流量至核心骨幹的回程線路（Backhaul）成為嚴重壅塞瓶頸，迫使電信商巨資升級回程光纖',
      'WAN 三層演進：Layer 1（Leased Line 專線，成本高欠彈性）-> Layer 2（PSDN 封包交換如 Frame Relay / Carrier Ethernet，共享省成本）-> Layer 3（Carrier IP / MPLS 與 Internet VPN，因應全面 IP 化、QoS 與跨國低成本安全連線需求）',
      'Traffic Shaping 定義與網管關係：主動監測並延遲低優先權封包（如 P2P／批次備份），保留頻寬給高優先權關鍵業務（如 VoIP／ERP），讓網管人員在不盲目擴充昂貴 WAN 頻寬下確保 QoS 與投資報酬率',
      '除 Compression 外的技術：Priority Queuing / Rate Limiting（優先權排程與限速）、Caching & Deduplication（快取與重複資料刪除）、Protocol Acceleration（TCP/應用協定加速）',
    ],
    modelAnswer: `### (1) Triple Play 與 Backhaul Issue（98 上 Q1）
* **Triple Play（三網合一）**：電信或有線電視業者利用同一條寬頻存取網路，整合提供 **語音（Voice）**、**資料上網（Data）** 與 **視訊電視（Video / IPTV）** 三重服務。
* **Backhaul Issue（回程瓶頸問題）**：當大量用戶同時使用高頻寬的影音串流服務時，即使最後一哩存取端已完成升級，負責將各區機房或基地台流量匯聚回核心骨幹網路的**回程骨幹線路（Backhaul）** 若容量不足，便會發生嚴重壅塞，造成服務品質下降，業者必須投入龐大資本全面升級回程骨幹。

---

### (2) WAN 三層服務內容與演進原因（98 上 Q2）
1. **Layer 1（Leased Line 租用專線）**：提供點對點獨佔實體線路；因多據點成本過高且閒置頻寬浪費，演進至共享交換網路。
2. **Layer 2（PSDN，如 X.25 / Frame Relay / ATM / Carrier Ethernet）**：多企業共享電信商交換核心雲端，各點僅需一條線接往 POP；因企業全面 IP 化與遠端／跨國安全通訊需求，進一步演進至 Layer 3。
3. **Layer 3（Carrier IP / MPLS 與 Internet VPN）**：由電信商直接於 IP 層結合 MPLS 提供端對端 QoS，或直接透過低價公眾 Internet 搭配加密 VPN 實現安全互連。

---

### (3) Traffic Shaping（流量整形）與 WAN 最佳化（98 上 Q4）
* **定義與網管關係**：流量整形（又稱 Packet Shaping）是網管設備主動識別流量類型，對非關鍵流量（如 P2P 下載、影音娛樂）進行速率限制或延遲排隊，以保留頻寬給關鍵業務（如 VoIP、ERP）。這讓網管人員在不持續支付高額 WAN 專線擴充費用的前提下，確保核心業務的 QoS 與投資報酬率。
* **除 Compression（資料壓縮）外的常見技術**：
  1. **Priority Queuing & Rate Limiting**：依應用設定優先權佇列與頻寬上限。
  2. **Caching & Data Deduplication（快取與重複資料刪除）**：將重複傳輸的檔案區塊快取於本地，跨 WAN 僅傳送短指標。
  3. **Protocol Acceleration**：最佳化高延遲環境下 TCP 視窗與健談協定（如 SMB/CIFS）的來回確認次數。`,
  },
  {
    id: 'essay-14',
    chapter: 'Other',
    examRefs: '95(Q1)、104(Q1)',
    frequency: '1 / 9 份（基礎名詞與元件題）',
    title: 'PSTN 四大元件，以及 Wi-Fi Direct 與 Carrier Ethernet 名詞解釋',
    prompt:
      '(1) 請詳細說明 PSTN（Public Switched Telephone Network）的四個主要元件（Elements）分別代表什麼意思？\n(2) 名詞解釋：Wi-Fi Direct 與 Carrier Ethernet。',
    keyPoints: [
      'PSTN 元件 1：Customer Premises Equipment (CPE) — 用戶端設備（電話機、數據機、PBX）',
      'PSTN 元件 2：Access Line / Local Loop — 連接用戶端至本地電信機房的實體線路（傳統 1-pair 雙絞銅線）',
      'PSTN 元件 3：Switches（End Office / Tandem Switches）— 通話前建立暫時端對端電路的交換機',
      'PSTN 元件 4：Trunk Lines — 連接各電信交換機之間的高容量多工骨幹線路',
      'Wi-Fi Direct：不需傳統無線基地台（AP），即可讓支援裝置直接進行點對點（Device-to-Device）高速加密 Wi-Fi 傳輸的技術',
      'Carrier Ethernet：強化版電信級乙太網路（MEF 標準），將 LAN 乙太網延伸至 MAN/WAN，具備高速、低成本、高頻寬彈性（E-Line / E-LAN）與電信級維運管理能力',
    ],
    modelAnswer: `### (1) PSTN 的四個主要元件（95 上 Q1）
1. **Customer Premises Equipment（CPE，用戶端設備）**：放置於用戶家中或辦公室的終端設備，如電話機、傳真機、數據機或企業交換總機（PBX）。
2. **Access Line / Local Loop（存取線路／本地迴路）**：從用戶端延伸至最近電信局端交換機房（End Office）的專屬線路，傳統上為 1-pair 語音等級雙絞銅線（即最後一哩）。
3. **Switches（交換機，含 End Office 與 Tandem/Toll Switch）**：依據撥號號碼在通話建立前動態串接一條專屬的端對端電路路徑（電路交換），通話結束後釋放。
4. **Trunk Lines（中繼幹線）**：連接各電信局端交換機之間的高容量骨幹線路（多為光纖），透過多工技術同時承載數千通以上語音與資料連線。

---

### (2) 名詞解釋（104 上 Q1）
* **Wi-Fi Direct**：由 Wi-Fi Alliance 推出的點對點無線通訊標準，允許手機、筆電、印表機等支援裝置在**不需要經過無線基地台（AP）或路由器**的情況下，直接建立加密的高速 Wi-Fi 連線，其傳輸速率與距離皆遠優於傳統藍牙。
* **Carrier Ethernet（電信級乙太網路）**：以標準區域網路 Ethernet（IEEE 802.3）為基礎，經由都會乙太網路論壇（MEF）強化擴充性、服務品質（QoS）、快速容錯與電信級監控管理（OAM），由電信商提供 E-Line（類專線）與 E-LAN（多點延伸區網）服務，是目前企業成長最快的廣域網路核心技術之一。`,
  },
  {
    id: 'essay-15',
    chapter: 'Other',
    examRefs: '95(Q7)、98(Q7-8)、99(Q6-7)、104(Q7-10)、106(Q5)、107(Q5-6)、110(Q4)、未標年(Q4-5)',
    frequency: '7 / 9 份（幾乎每年必考的 20%–30% 報告與心得題）',
    title: '後半學期他組分組報告分析與課程學習心得（考前必備模板）',
    prompt:
      '(1) 請就後半學期你印象最深的 1 至 2 組他組分組報告，詳細說明：(a) 主要內容、(b) 與課程哪一部分有怎樣的關係、(c) 你自己聽完後的心得與想法。（注意：必須先寫出你自己報告過的題目，且不可寫自己的題目，否則不計分！）\n(2) 請列出本學期課程中印象最深刻的兩個部分，以及相較學期初你進步或收穫最多的地方。',
    keyPoints: [
      '答題前「務必先寫出自己這一組報告的題目名稱」，避免違反規定遭不計分',
      '挑選 2 組（預備 2 組以防題目要求兩組）印象最深的他組報告，絕不包含自己的組別',
      '每組報告清楚分三段作答：(1) 技術原理與實作／示範內容、(2) 精準對應課程章節（例如 Ch06 無線安全／Ch08 Router & ARP／Ch09 DNS & VPN／Ch10 SDN & MPLS／Ch11 P2P）、(3) 具體技術收穫或實務反思',
      '課程印象最深刻處（準備 2 點）：具體點出技術因果（例如從 Wireshark / Subnet Mask 實務情境理解為何設錯網路不通，或從 TJX / Evil Twin 案例理解無線資安縱深防禦）',
      '最大進步與收穫（準備 2 點）：對照學期初與學期末的認知轉變（例如從只會設定家用路由器，進階到能系統化分析 L2/L3 封包流程、子網路規劃與企業 WAN 選型）',
    ],
    modelAnswer: `### 考前高分作答檢查與結構模板

*(本題占分常高達 20% 至 30%，屬於可於考前預先整理妥當的穩拿分題，請依本學期實際聽講紀錄填入以下骨架：)*

**【第一步：防零分聲明（必寫）】**
* 「本人本學期報告之題目為：《＿＿＿＿＿＿＿＿》。（以下所撰述之報告均非本人組別）」

---

**【第二步：他組報告結構範本（建議預先準備兩組）】**
* **報告題目**：《例如：ARP Spoofing 中間人攻擊實作／SDN Mininet 流量控制／Wireshark 封包分析／IPsec VPN 架設》
  1. **主要內容**：簡述該組探討的技術核心、實驗拓樸或現場 Demo 流程（包含使用工具、遇到的障礙如防火牆設定與解決方法）。
  2. **與課程之關聯**：精準連結本學期講義章節（例如「對應 Ch08 ARP 協定無狀態認證缺陷」或「對應 Ch10 SDN 控制平面與資料平面分離架構」），說明該報告如何驗證課堂理論。
  3. **個人心得與想法**：寫出具體的啟發、實務企業部署時須注意的資安或維運風險（切忌只寫「報告很精彩、很有收穫」等空泛語句）。

---

**【第三步：課程印象深刻與最大收穫（預備兩點具體案例）】**
1. **印象深刻點 1（網路層系統化邏輯）**：透過 Ch08 Router 3 階段路由決策、Subnet Mask 與 ARP 的串聯，徹底理解封包在跨網段傳送時 Layer 2 MAC 逐跳替換與 Layer 3 IP 維持不變的底層邏輯。
2. **印象深刻點 2（企業資安與成本權衡思維）**：從 TJX 入侵事件、Evil Twin 防護到 Leased Line / Carrier Ethernet / MPLS 與 IPsec / SSL-TLS VPN 的比較，學會站在企業 IT 決策者角度權衡安全性、QoS 與管理成本。`,
    commonMistakes:
      '最致命失誤：忘記在作答前先寫出「自己報告過的題目」，或不小心寫到自己那一組的主題，依歷屆考卷規定該大題將直接不計分！',
  },
];
