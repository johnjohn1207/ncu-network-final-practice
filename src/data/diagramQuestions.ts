import { DiagramQuestion } from '../types/question';

export const DIAGRAM_QUESTIONS: DiagramQuestion[] = [
  {
    id: 'diag-01',
    chapter: 'Ch08',
    examRefs: '106(Q2) 明確要求畫圖、95/98/99/100/104/107/110 必考',
    title: 'Router 網路拓樸與 6 欄位 Routing Table 封包轉送決策圖',
    prompt:
      '請畫出一個包含 Router A（具多個 Interface 連接不同子網路與鄰近 Router）的網路拓樸示意圖，並搭配一張典型 6 欄位 Routing Table，圖解說明當封包（例如目的 IP 為 60.3.47.129）進入 Router A 時如何經過 3 階段決策選出最佳路徑並送出。',
    checklist: [
      '畫出網狀（Mesh）拓樸：Router A 連接多個 Interface（例如 Eth0/1/2/3）通往不同 Next-Hop Router 與本地子網路（Local）',
      '標示進入 Router A 的封包及其 Destination IP 位址',
      '畫出標準 6 欄位 Routing Table：Row、Destination、Mask、Metric、Interface、Next-Hop Router',
      '標示至少 2 列以上會 Match 的路由規則（含不同 Mask 長度與同 Mask 平手時比 Metric 的情境），以及一列 Default Route（0.0.0.0 /0）',
      '標註 3 階段流程：Find All Matches -> Longest Match / Metric Tie-Breaker -> Forward out Interface（區分 Next-Hop Router 與 Local）',
    ],
    svgKey: 'router_ops',
    explanation:
      '106 上 Q2 明確提示「you could draw a routing table and an internet figure, then use the table and figure to answer question」。畫圖時務必凸顯 Router 屬於 Mesh 網狀拓樸（有多條替代路徑），並在路由表中設計「不同遮罩長度」與「相同遮罩不同 Metric」的規則，讓閱卷者一眼看出你完全掌握 3 階段路由決策。',
  },
  {
    id: 'diag-02',
    chapter: 'Ch09',
    examRefs: '100(Q4)、104(Q5)、106(Q3)',
    title: 'IPsec Transport Mode vs. Tunnel Mode 封包結構與保護範圍對照圖',
    prompt:
      '請畫圖對比 IPsec 的「Transport Mode（傳輸模式）」與「Tunnel Mode（通道模式）」，須同時呈現：(1) 兩種模式在企業內部網路與公眾 Internet 上的保護範圍差異，以及 (2) 兩種模式加密後的 IP 封包標頭封裝結構差異。',
    checklist: [
      'Transport Mode 拓樸：標示保護範圍為 Host-to-Host（橫跨內部網路與公眾 Internet）',
      'Transport Mode 封包結構：保留「原始 IP Header」在最外層，僅加密 IPsec 標頭後的 TCP/UDP 與 Data',
      'Tunnel Mode 拓樸：畫出兩端 IPsec VPN Gateway，標示保護範圍僅限兩台 Gateway 之間的公眾 Internet',
      'Tunnel Mode 封包結構：將「原始 IP Header + TCP/UDP + Data」整包加密，並在最外層加上「New IP Header（來源／目的為兩端 Gateway IP）」',
      '清楚標註加密（Encrypted）與未加密的邊界範圍',
    ],
    svgKey: 'ipsec_modes',
    explanation:
      '答 IPsec 申論題時，畫出 Transport Mode 與 Tunnel Mode 的封包結構與網路區段保護圖是最具說服力的得分關鍵。重點在於 Transport Mode 保留原始 IP Header 且保護涵蓋端點到端點；Tunnel Mode 則以新 IP Header 封裝整包加密的原始封包，並將加解密責任集中於兩端 VPN Gateway。',
  },
  {
    id: 'diag-03',
    chapter: 'Ch06',
    examRefs: '100(Q2)、110(Q1)、97期中(Q3)、98期中(Q3)',
    title: '無線傳輸傳播問題（Propagation Problems）與相位干擾示意圖',
    prompt:
      '請畫圖呈現無線電波傳輸時的關鍵傳播問題，至少包含：(1) 球面波平方反比衰減（1/r²）、(2) 障礙物造成陰影區（Shadow Zone / Dead Spot）、(3) 多重路徑反射（Multipath Interference）以及直接波與反射波的同相（In-phase）增強與反相（Out-of-phase）抵消波形圖。',
    checklist: [
      '畫出天線以球面擴散及距離 r 與 2r 時面積變 4 倍、強度剩 1/4 的示意',
      '畫出障礙物（牆壁／建築）阻擋電波並在後方標示 Shadow Zone（Dead Spot）',
      '畫出基地台（AP）到接收端同時存在「直接路徑（Direct Signal）」與「反射路徑（Reflected Signal）」',
      '畫出兩波形同相（In-phase）疊加振幅增強、反相（Out-of-phase）波峰對波谷互相抵消歸零的示意圖',
      '補充標註水氣／空氣造成 Absorptive Attenuation 與其他同頻裝置造成 EMI',
    ],
    svgKey: 'wireless_prop',
    explanation:
      '歷屆 100 上與 110 上期末考皆考出無線傳播問題（20%），講義 Ch06 P12–P18 透過球面波、陰影區與正弦波相位干涉圖完整說明五大問題。在考卷上搭配簡潔波形與反射圖，可清楚區分 Shadow Zone、Absorptive Attenuation 與 Multipath Interference。',
  },
  {
    id: 'diag-04',
    chapter: 'Ch06',
    examRefs: '98期中(Q4)、110 是非題(22) 與 115 講義 Ch06 P50–P58',
    title: 'Hidden Terminal（隱藏節點）碰撞問題與 RTS/CTS + ACK 機制圖',
    prompt:
      '請畫圖說明 IEEE 802.11 無線網路為何無法使用 CSMA/CD 而須採用 CSMA/CA + ACK，須畫出 Hidden Terminal（Node A、AP/Node B、Node C）的無線涵蓋半徑重疊圖，並圖解 RTS/CTS 如何避免碰撞。',
    checklist: [
      '畫出 Node A、中心節點 B（AP）與 Node C 的位置與訊號涵蓋圓圈',
      '清楚表現 A 與 C 彼此落在對方訊號範圍之外（無法互相偵測載波），但 B 同時處於 A 與 C 的涵蓋交集內',
      '標示若不使用防護，A 與 C 同時傳送資料會在 B 處發生碰撞（Collision）',
      '畫出 RTS/CTS 時序：A 先送 RTS 給 B -> B 廣播回應 CTS（A 與 C 皆可收到）',
      '標示 C 收到 B 的 CTS 後主動靜默等待（NAV 退避），讓 A 順利傳送 Data 並收到 B 的 ACK',
    ],
    svgKey: 'hidden_terminal',
    explanation:
      '98 期中 Q4 考古題詳解明確以 Node A、B、C 涵蓋圓圖解釋 Hidden Terminal 問題。由於無線裝置無法在發射同時偵測遠端碰撞（且 A、C 聽不到彼此），因此 802.11 強制採用 CSMA/CA + ACK，並可選用 RTS/CTS 解決隱藏節點碰撞。',
  },
  {
    id: 'diag-05',
    chapter: 'Ch10',
    examRefs: '99(Q2)、100(Q1)、106(Q4)、107(Q4)',
    title: 'Leased Line 全網狀專線 vs. PSDN / Carrier Ethernet 雲端架構對比圖',
    prompt:
      '假設一家企業擁有 4 個據點（Site A、B、C、D）需要彼此互連。請分別畫出採用「全網狀租用專線（Leased Line）」與採用「PSDN / Carrier Ethernet（雲端共用核心）」兩種拓樸架構圖，並標示線路數量與 POP（Point of Presence）位置。',
    checklist: [
      '左側畫出 4 個據點（A、B、C、D）兩兩相連的全網狀專線，共 6 條專線（標註公式 N(N-1)/2）',
      '右側中間畫出 PSDN / Carrier Ethernet 雲端核心（Cloud）',
      '右側 4 個據點各自只需拉 1 條存取線路（共 4 條）連接至最近的 POP（Point of Presence）',
      '標註專線端點需透過 CSU/DSU 或專屬路由器自行管理；PSDN 內部交換則委外由電信商維運',
      '標註經濟規模與擴充第 5 個據點時專線須新增 4 條、PSDN 僅須新增 1 條的差異',
    ],
    svgKey: 'psdn_vs_leased',
    explanation:
      '100 上 Q1 考古題詳解即是以「4 間企業若拉專線需要 6 條專線，改用 PSDN 則每端只需 1 條存取線連向 POP」的對照圖作答。此圖同時適用於比較 Leased Line 與 Carrier Ethernet 的擴充性與成本結構。',
  },
  {
    id: 'diag-06',
    chapter: 'Ch10',
    examRefs: '104(Q4)、106(Q4)、107(Q4)',
    title: 'MPLS Label-Switched Path（LSP）與標籤封裝位置圖',
    prompt:
      '請畫出 MPLS 網路的運作示意圖，須包含：(1) MPLS 封包結構（清楚標示 MPLS Label 插入在 Frame Header 與 IP Packet Header 之間），以及 (2) 封包經由入口邊緣路由器加上 Label、核心路由器依 Label Table 沿 LSP 快速轉送、出口路由器移除 Label 的流程。',
    checklist: [
      '畫出封包層次結構：[Frame Header] | [MPLS Label] | [IP Packet Header] | [Payload]',
      '畫出入口邊緣路由器（Ingress Router / LER）負責為特定 IP 流向加上 Label（例如 Label 123）',
      '畫出核心標籤交換路由器（Core Router / LSR）僅查詢短小的 Label Table（非龐大 IP Routing Table）快速決定輸出介面與替換 Label',
      '畫出預先建立好的 Label-Switched Path（LSP）路徑箭頭',
      '畫出出口邊緣路由器（Egress Router）移除 MPLS Label 並還原標準 IP 封包送往目的地',
    ],
    svgKey: 'mpls_lsp',
    explanation:
      '對照 Ch10 P39–P43 講義原圖，MPLS 最重要的兩個視覺重點為：1. MPLS Label 夾於 Layer 2 Frame Header 與 Layer 3 IP Header 之間；2. 核心路由器只做極簡的 Label Table 查表，省去傳統 IP 路由每封包都要重複 3 階段比對的龐大運算負擔。',
  },
  {
    id: 'diag-07',
    chapter: 'Ch11',
    examRefs: '104(Q3)、未標年(Q3)',
    title: 'Skype 混合式 P2P 架構圖（Login Server、Supernodes、Ordinary Nodes）',
    prompt:
      '請畫出 Skype 的混合式 P2P（Hybrid P2P）運作架構圖，清楚標示集中式 Login Server、分散式 Supernodes 覆蓋網路與 Ordinary Nodes（一般用戶端），並以箭頭步驟標出「登入認證 -> 目錄查詢 -> 直接 P2P 媒體傳輸（與 NAT 中繼）」流程。',
    checklist: [
      '畫出唯一集中式元件：Login Server（標示僅負責帳號登入驗證）',
      '畫出多個彼此互連的分散式 Supernodes（標示由具公有 IP 與高頻寬之一般用戶電腦擔任）',
      '畫出 Ordinary Nodes（Caller A 與 Callee B）各自連上鄰近 Supernode',
      '以編號箭頭標示：1. 向 Login Server 登入、2. 向 Supernode 查詢受話方位置、3. A 與 B 建立直接 P2P 加密語音／視訊連線',
      '補充虛線標註：若雙方皆位於嚴格 NAT/防火牆後無法直連，則經由 Supernode 進行封包中繼（Relay）',
    ],
    svgKey: 'skype_p2p',
    explanation:
      '104 上 Q3 與未標年 Q3 均考 Skype 運作原理。透過此架構圖能一眼說清楚為何 Skype 雖有集中式 Login Server，卻因目錄索引與媒體傳輸全靠 Supernodes 與 Ordinary Nodes 點對點完成，而被歸類為 P2P 應用。',
  },
  {
    id: 'diag-08',
    chapter: 'Other',
    examRefs: '99上整理檔(Q5)、98期中(Q1)、99期中(Q2) 明確要求畫圖',
    title: 'Ethernet Switch 階層式拓樸、Switch Table 與 RSTP（802.1w）備援線路圖',
    prompt:
      '請畫圖說明 Ethernet Switch 的階層式佈局（Hierarchy）與 Switch Table 如何依 MAC 位址轉送訊框；並另畫出加入備援線路（Backup Link）後，802.1w RSTP 如何透過停用特定 Port 防止迴圈（Loop）與廣播風暴，並在主線路故障時自動啟用備援。',
    checklist: [
      '畫出核心／分布／存取層的階層式樹狀（Hierarchy）Switch 拓樸與多台連接主機',
      '畫出一張 Switch Table（包含 MAC Address 與對應唯一 Port 欄位）',
      '在兩台 Switch 之間以虛線畫出一條備援線路（Backup Link），標示若同時啟用會形成 Loop 與 Broadcast Storm',
      '標示正常運作時 RSTP 自動將備援線路一端設為 Blocked / Disabled（邏輯上維持無迴圈樹狀）',
      '標示當主要鏈路發生 Single Point of Failure（故障打叉）時，RSTP 快速偵測並將備援線路切換為 Forwarding 狀態恢復通訊',
    ],
    svgKey: 'switch_rstp',
    explanation:
      '98 期中 Q1、99 期中 Q2 與 99 上彙整檔 Q5 均明確要求「需畫圖描述 Switch 運作與 RSTP 如何解決階層網路單點故障與迴圈問題」。重點在於對比「單一路徑有單點故障」與「加備援線會產生迴圈」的兩難，並以 RSTP 的 Blocked -> Forwarding 切換完美解題。',
  },
  {
    id: 'diag-09',
    chapter: 'Other',
    examRefs: '95(Q1) 明確要求畫圖',
    title: 'PSTN（公眾交換電話網路）四大元件架構圖',
    prompt:
      '請畫圖表示 PSTN（Public Switched Telephone Network）的四個主要元件（Elements），清楚呈現用戶端到另一端用戶之間的完整連線架構並標註各元件名稱。',
    checklist: [
      '畫出兩端用戶端的 CPE（Customer Premises Equipment，如電話機、數據機、PBX）',
      '畫出連接 CPE 到最近電信機房的 Access Line / Local Loop（存取線路／最後一哩雙絞銅線）',
      '畫出電信商機房內的電話交換機 Switches（包含本地端局 End Office Switch 與長途轉接 Tandem/Toll Switch）',
      '畫出連接各電信交換機之間的高容量骨幹 Trunk Lines（中繼幹線）',
      '標註通話前由交換機動態建立端對端專屬電路（電路交換）的特性',
    ],
    svgKey: 'pstn_elements',
    explanation:
      '95 上 Q1 明確要求「請畫圖表示 PSTN 的四個 element，並詳細說明每個 element 代表的意思」。四個核心元件依序為：CPE <-> Access Line (Local Loop) <-> Switches <-> Trunk Lines <-> Switches <-> Access Line <-> CPE。',
  },
];
