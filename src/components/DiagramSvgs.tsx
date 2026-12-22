import React from 'react';
import { DiagramSvgKey } from '../types/question';

interface Props {
  svgKey: DiagramSvgKey;
}

export const DiagramSvg: React.FC<Props> = ({ svgKey }) => {
  switch (svgKey) {
    case 'router_ops':
      return (
        <svg viewBox="0 0 780 415" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Router 工作原理與 Routing Table 示意圖">
          <defs>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b3a63" />
            </marker>
            <marker id="arr-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
            </marker>
          </defs>
          <rect width="780" height="415" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">Router A（Mesh 網狀拓樸）與 6 欄位 Routing Table 路由決策圖</text>

          {/* Incoming packet */}
          <rect x="20" y="88" width="142" height="48" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
          <text x="91" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">進入封包</text>
          <text x="91" y="126" textAnchor="middle" fontSize="11.5" fontFamily="Consolas" fill="#78350f">Dst: 60.3.47.129</text>
          <line x1="162" y1="112" x2="218" y2="112" stroke="#1b3a63" strokeWidth="2.2" markerEnd="url(#arr-blue)" />

          {/* Router A */}
          <rect x="224" y="72" width="134" height="80" rx="10" fill="#1b3a63" />
          <text x="291" y="104" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">Router A</text>
          <text x="291" y="123" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">1. 查全部列 Match</text>
          <text x="291" y="139" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">2. 最長前綴 / Metric</text>

          {/* Outgoing interfaces */}
          <line x1="358" y1="86" x2="516" y2="56" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5,4" markerEnd="url(#arr-blue)" />
          <text x="434" y="54" textAnchor="middle" fontSize="10.5" fill="#475569">Eth0 / Eth1</text>
          <rect x="524" y="38" width="234" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" />
          <text x="641" y="60" textAnchor="middle" fontSize="11.5" fill="#334155">Next-Hop Router G / F（其他路徑）</text>

          <line x1="358" y1="112" x2="516" y2="112" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5,4" markerEnd="url(#arr-blue)" />
          <text x="436" y="104" textAnchor="middle" fontSize="10.5" fill="#475569">Eth2 (Cost=8)</text>
          <rect x="524" y="94" width="234" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" />
          <text x="641" y="116" textAnchor="middle" fontSize="11.5" fill="#334155">Next-Hop Router H (10.0.2.5)</text>

          <line x1="358" y1="138" x2="516" y2="168" stroke="#15803d" strokeWidth="2.8" markerEnd="url(#arr-green)" />
          <text x="424" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">Eth3 最佳路徑 (Cost=3)</text>
          <rect x="524" y="148" width="234" height="42" rx="6" fill="#ecfdf3" stroke="#15803d" strokeWidth="2" />
          <text x="641" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14532d">Local 本地子網路 (60.3.47.0/24)</text>
          <text x="641" y="182" textAnchor="middle" fontSize="10.5" fill="#15803d">以 ARP 查目的 MAC 並封裝送達</text>

          {/* Routing Table */}
          <text x="20" y="218" fontSize="13" fontWeight="700" fill="#1b3a63">Router A Routing Table（6 欄位）</text>
          <rect x="20" y="226" width="740" height="28" fill="#1b3a63" />
          <g fontSize="11.5" fontWeight="700" fill="#ffffff">
            <text x="36" y="244">Row</text>
            <text x="95" y="244">Destination</text>
            <text x="235" y="244">Mask (/Prefix)</text>
            <text x="395" y="244">Metric (Cost)</text>
            <text x="515" y="244">Interface</text>
            <text x="605" y="244">Next-Hop Router</text>
          </g>

          {/* Table Rows */}
          {[
            { row: '1', dst: '0.0.0.0', mask: '0.0.0.0 (/0)', met: '10', intf: 'Eth0', nh: '10.0.0.1 (Match)', best: false },
            { row: '2', dst: '60.3.0.0', mask: '255.255.0.0 (/16)', met: '5', intf: 'Eth1', nh: '10.0.1.2 (Match)', best: false },
            { row: '3', dst: '60.3.47.0', mask: '255.255.255.0 (/24)', met: '8', intf: 'Eth2', nh: '10.0.2.5 (Match)', best: false },
            { row: '4', dst: '60.3.47.0', mask: '255.255.255.0 (/24)', met: '3', intf: 'Eth3', nh: 'Local（最佳選中）', best: true },
          ].map((r, i) => (
            <g key={r.row}>
              <rect
                x="20"
                y={254 + i * 28}
                width="740"
                height="28"
                fill={r.best ? '#ecfdf3' : i % 2 === 0 ? '#ffffff' : '#f1f5f9'}
                stroke="#cbd5e1"
              />
              <g fontSize="11.5" fontFamily="Consolas, Microsoft JhengHei" fill={r.best ? '#14532d' : '#1e293b'} fontWeight={r.best ? '700' : '400'}>
                <text x="42" y={272 + i * 28}>{r.row}</text>
                <text x="95" y={272 + i * 28}>{r.dst}</text>
                <text x="235" y={272 + i * 28}>{r.mask}</text>
                <text x="420" y={272 + i * 28}>{r.met}</text>
                <text x="520" y={272 + i * 28}>{r.intf}</text>
                <text x="605" y={272 + i * 28}>{r.nh}</text>
              </g>
            </g>
          ))}
          <text x="20" y="384" fontSize="11" fill="#334155">
            決策推導：階段 1 檢視全部列（Row 1–4 皆 Match）-&gt; 階段 2 最長前綴為 Row 3 與 Row 4（/24 平手）
          </text>
          <text x="20" y="402" fontSize="11" fontWeight="700" fill="#15803d">
            -&gt; 比較 Cost Metric：Row 4 (3) &lt; Row 3 (8) -&gt; 階段 3 選定 Row 4，由 Eth3 透過 ARP 送交本地子網路目的主機。
          </text>
        </svg>
      );

    case 'ipsec_modes':
      return (
        <svg viewBox="0 0 760 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IPsec Transport Mode 與 Tunnel Mode 對照圖">
          <rect width="760" height="400" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">IPsec Transport Mode vs. Tunnel Mode 保護範圍與封包結構對照</text>

          {/* Transport Mode */}
          <rect x="20" y="44" width="720" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="36" y="68" fontSize="13.5" fontWeight="700" fill="#0f766e">1. Transport Mode（Host-to-Host 全程保護，每台主機須設憑證，成本高）</text>

          {/* Topology 1 */}
          <rect x="40" y="84" width="84" height="34" rx="5" fill="#e6f5f3" stroke="#0f766e" strokeWidth="1.5" />
          <text x="82" y="105" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">Host A</text>
          <rect x="200" y="84" width="90" height="34" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="245" y="105" textAnchor="middle" fontSize="11" fill="#334155">Site A 內網</text>
          <rect x="330" y="84" width="100" height="34" rx="16" fill="#fef2f2" stroke="#b91c1c" />
          <text x="380" y="105" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">Internet</text>
          <rect x="470" y="84" width="90" height="34" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="515" y="105" textAnchor="middle" fontSize="11" fill="#334155">Site B 內網</text>
          <rect x="636" y="84" width="84" height="34" rx="5" fill="#e6f5f3" stroke="#0f766e" strokeWidth="1.5" />
          <text x="678" y="105" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">Host B</text>
          <line x1="124" y1="101" x2="636" y2="101" stroke="#0f766e" strokeWidth="3" strokeDasharray="6,3" />
          <text x="380" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">IPsec 端對端保護（涵蓋內網與 Internet）</text>

          {/* Packet 1 */}
          <rect x="110" y="148" width="150" height="34" fill="#fef3c7" stroke="#b45309" />
          <text x="185" y="169" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#78350f">原始 IP Header（未加密）</text>
          <rect x="260" y="148" width="120" height="34" fill="#1b3a63" stroke="#1b3a63" />
          <text x="320" y="169" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">IPsec Header</text>
          <rect x="380" y="148" width="270" height="34" fill="#dcfce7" stroke="#15803d" strokeWidth="1.8" />
          <text x="515" y="169" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14532d">已加密：TCP/UDP Header + 應用層資料</text>

          {/* Tunnel Mode */}
          <rect x="20" y="216" width="720" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="36" y="240" fontSize="13.5" fontWeight="700" fill="#1b3a63">2. Tunnel Mode（Gateway-to-Gateway 僅保護公眾網段，內部主機免設定，成本低）</text>

          {/* Topology 2 */}
          <rect x="40" y="256" width="84" height="34" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="82" y="277" textAnchor="middle" fontSize="11.5" fill="#334155">Host A</text>
          <line x1="124" y1="273" x2="188" y2="273" stroke="#94a3b8" strokeWidth="2" />
          <text x="156" y="266" textAnchor="middle" fontSize="10" fill="#64748b">明文</text>

          <rect x="188" y="252" width="102" height="42" rx="5" fill="#1b3a63" />
          <text x="239" y="271" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">IPsec GW A</text>
          <text x="239" y="286" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">加解密端點</text>

          <rect x="330" y="256" width="100" height="34" rx="16" fill="#fef2f2" stroke="#b91c1c" />
          <text x="380" y="277" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">Internet</text>

          <rect x="470" y="252" width="102" height="42" rx="5" fill="#1b3a63" />
          <text x="521" y="271" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">IPsec GW B</text>
          <text x="521" y="286" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">加解密端點</text>

          <line x1="290" y1="273" x2="470" y2="273" stroke="#1b3a63" strokeWidth="3.5" />
          <text x="380" y="306" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1b3a63">IPsec Tunnel 加密通道（僅限 GW A 至 GW B）</text>

          <line x1="572" y1="273" x2="636" y2="273" stroke="#94a3b8" strokeWidth="2" />
          <text x="604" y="266" textAnchor="middle" fontSize="10" fill="#64748b">明文</text>
          <rect x="636" y="256" width="84" height="34" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="678" y="277" textAnchor="middle" fontSize="11.5" fill="#334155">Host B</text>

          {/* Packet 2 */}
          <rect x="55" y="324" width="150" height="36" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="130" y="340" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">New IP Header</text>
          <text x="130" y="354" textAnchor="middle" fontSize="10" fill="#1e40af">(GW A -&gt; GW B)</text>
          <rect x="205" y="324" width="110" height="36" fill="#1b3a63" stroke="#1b3a63" />
          <text x="260" y="346" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">IPsec Header</text>
          <rect x="315" y="324" width="390" height="36" fill="#dcfce7" stroke="#15803d" strokeWidth="1.8" />
          <text x="510" y="346" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14532d">整包加密：[原始 IP Header + TCP/UDP Header + 應用層資料]</text>
        </svg>
      );

    case 'wireless_prop':
      return (
        <svg viewBox="0 0 760 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="無線傳輸五大傳播問題示意圖">
          <rect width="760" height="400" fill="#f8fafc" rx="8" />
          <text x="20" y="26" fontSize="15" fontWeight="700" fill="#1b3a63">無線傳輸傳播問題（Propagation Problems）核心圖解</text>

          {/* Box 1: Inverse Square Law */}
          <rect x="20" y="42" width="350" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="34" y="64" fontSize="12.5" fontWeight="700" fill="#1b3a63">1. 平方反比衰減 S2 = S1 × (r1 / r2)²</text>
          <circle cx="95" cy="132" r="10" fill="#1b3a63" />
          <text x="95" y="136" textAnchor="middle" fontSize="9.5" fill="#fff">AP</text>
          <circle cx="95" cy="132" r="34" fill="none" stroke="#2563eb" strokeWidth="1.6" strokeDasharray="4,3" />
          <circle cx="95" cy="132" r="64" fill="none" stroke="#60a5fa" strokeWidth="1.6" strokeDasharray="4,3" />
          <line x1="95" y1="132" x2="129" y2="132" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="114" y="126" fontSize="10" fill="#1d4ed8">r</text>
          <line x1="95" y1="132" x2="152" y2="162" stroke="#2563eb" strokeWidth="1.5" />
          <text x="145" y="172" fontSize="10" fill="#2563eb">2r</text>
          <text x="180" y="102" fontSize="11.5" fill="#334155">距離加倍 (r -&gt; 2r)</text>
          <text x="180" y="122" fontSize="11.5" fontWeight="700" fill="#b91c1c">訊號強度剩 1/4</text>
          <text x="180" y="148" fontSize="11" fill="#475569">例：10 m 處 20 mW</text>
          <text x="180" y="166" fontSize="11" fill="#475569">20 m 處剩 5 mW</text>
          <text x="180" y="190" fontSize="10.5" fill="#0f766e">＋空氣／水氣造成吸收衰減</text>

          {/* Box 2: Shadow Zones & EMI */}
          <rect x="390" y="42" width="350" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="404" y="64" fontSize="12.5" fontWeight="700" fill="#1b3a63">2. 陰影區（Shadow Zone）與 EMI 干擾</text>
          <circle cx="440" cy="132" r="14" fill="#1b3a63" />
          <text x="440" y="136" textAnchor="middle" fontSize="10" fill="#fff">AP</text>
          <line x1="454" y1="132" x2="545" y2="100" stroke="#2563eb" strokeWidth="2" />
          <line x1="454" y1="132" x2="545" y2="132" stroke="#2563eb" strokeWidth="2" />
          <line x1="454" y1="132" x2="545" y2="164" stroke="#2563eb" strokeWidth="2" />
          {/* Obstacle */}
          <rect x="548" y="88" width="22" height="86" fill="#475569" />
          <text x="559" y="189" textAnchor="middle" fontSize="10.5" fill="#334155">厚牆／金屬</text>
          {/* Shadow */}
          <polygon points="570,88 710,72 710,192 570,174" fill="#cbd5e1" opacity="0.65" />
          <text x="640" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">Shadow Zone</text>
          <text x="640" y="142" textAnchor="middle" fontSize="10.5" fill="#475569">(Dead Spot)</text>
          <text x="640" y="160" textAnchor="middle" fontSize="10" fill="#b91c1c">頻率越高越嚴重</text>

          {/* Box 3: Multipath Interference */}
          <rect x="20" y="220" width="720" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="34" y="242" fontSize="12.5" fontWeight="700" fill="#b91c1c">3. 多重路徑干擾（Multipath Interference，WLAN 最嚴重問題）與相位干涉</text>

          {/* Reflection diagram */}
          <line x1="40" y1="262" x2="310" y2="262" stroke="#475569" strokeWidth="4" />
          <text x="175" y="256" textAnchor="middle" fontSize="10.5" fill="#475569">天花板／牆面反射</text>
          <rect x="44" y="318" width="44" height="28" rx="5" fill="#1b3a63" />
          <text x="66" y="336" textAnchor="middle" fontSize="10.5" fill="#fff">AP</text>
          <rect x="266" y="318" width="54" height="28" rx="5" fill="#0f766e" />
          <text x="293" y="336" textAnchor="middle" fontSize="10.5" fill="#fff">接收端</text>
          <line x1="88" y1="332" x2="266" y2="332" stroke="#15803d" strokeWidth="2.2" />
          <text x="177" y="349" textAnchor="middle" fontSize="10.5" fill="#15803d">直接波 (Direct)</text>
          <polyline points="88,322 177,264 266,322" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="5,3" />
          <text x="177" y="294" textAnchor="middle" fontSize="10.5" fill="#dc2626">反射波 (Reflected)</text>

          {/* In-phase vs Out-of-phase */}
          <rect x="350" y="254" width="180" height="116" rx="6" fill="#ecfdf3" stroke="#86efac" />
          <text x="440" y="272" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">同相 (In-Phase) -&gt; 增強</text>
          <path d="M 366 312 Q 386 286 406 312 T 446 312 T 486 312 T 516 312" fill="none" stroke="#15803d" strokeWidth="2" />
          <path d="M 366 324 Q 386 298 406 324 T 446 324 T 486 324 T 516 324" fill="none" stroke="#22c55e" strokeWidth="1.6" strokeDasharray="3,2" />
          <text x="440" y="358" textAnchor="middle" fontSize="10.5" fill="#14532d">波峰疊波峰，訊號變強</text>

          <rect x="544" y="254" width="180" height="116" rx="6" fill="#fef2f2" stroke="#fca5a5" />
          <text x="634" y="272" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b91c1c">反相 (Out-of-Phase) -&gt; 抵消</text>
          <path d="M 560 315 Q 580 289 600 315 T 640 315 T 680 315 T 710 315" fill="none" stroke="#b91c1c" strokeWidth="2" />
          <path d="M 560 315 Q 580 341 600 315 T 640 315 T 680 315 T 710 315" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4,2" />
          <text x="634" y="358" textAnchor="middle" fontSize="10.5" fill="#991b1b">波峰對波谷，訊號歸零</text>
        </svg>
      );

    case 'hidden_terminal':
      return (
        <svg viewBox="0 0 760 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hidden Terminal 與 RTS/CTS 示意圖">
          <defs>
            <marker id="arr-ht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b3a63" />
            </marker>
          </defs>
          <rect width="760" height="390" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">Hidden Terminal（隱藏節點）問題與 CSMA/CA + RTS/CTS 防護圖</text>

          {/* Overlapping coverage */}
          <circle cx="235" cy="140" r="105" fill="#dbeafe" fillOpacity="0.45" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="5,4" />
          <circle cx="525" cy="140" r="105" fill="#dcfce7" fillOpacity="0.45" stroke="#15803d" strokeWidth="1.8" strokeDasharray="5,4" />

          <circle cx="215" cy="140" r="24" fill="#1d4ed8" />
          <text x="215" y="144" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Node A</text>

          <circle cx="380" cy="140" r="28" fill="#b91c1c" />
          <text x="380" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Node B</text>
          <text x="380" y="153" textAnchor="middle" fontSize="10" fill="#fee2e2">(AP)</text>

          <circle cx="545" cy="140" r="24" fill="#15803d" />
          <text x="545" y="144" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Node C</text>

          <text x="215" y="200" textAnchor="middle" fontSize="11" fill="#1e3a8a">A 的涵蓋範圍</text>
          <text x="545" y="200" textAnchor="middle" fontSize="11" fill="#14532d">C 的涵蓋範圍</text>
          <text x="380" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b91c1c">
            A 與 C 彼此聽不到對方 -&gt; 同時傳送會在 B 處發生碰撞（Collision）
          </text>

          {/* RTS/CTS flow */}
          <rect x="30" y="256" width="700" height="118" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="48" y="278" fontSize="12.5" fontWeight="700" fill="#1b3a63">選用 RTS/CTS 解決步驟（CSMA/CA + ACK 為強制，RTS/CTS 為選用）：</text>
          <text x="48" y="302" fontSize="11.5" fill="#1e293b">1. Node A 先傳送 RTS（Request to Send）給 Node B（AP）。</text>
          <text x="48" y="322" fontSize="11.5" fill="#1e293b">2. Node B 回覆廣播 CTS（Clear to Send），處於 B 涵蓋範圍內的 Node A 與 Node C 皆會收到 CTS。</text>
          <text x="48" y="342" fontSize="11.5" fill="#15803d" fontWeight="600">3. Node C 收到 CTS 後得知頻道已被預訂，主動靜默等待（退避）；Node A 安全送出 Data 並收到 B 回傳 ACK。</text>
          <text x="48" y="362" fontSize="11" fill="#64748b">註：無線裝置無法在發射同時偵測遠端碰撞，故無法採用有線乙太網的 CSMA/CD。</text>
        </svg>
      );

    case 'psdn_vs_leased':
      return (
        <svg viewBox="0 0 760 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leased Line 全網狀專線與 PSDN 雲端架構對比圖">
          <rect width="760" height="380" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">全網狀租用專線（Leased Line）vs. PSDN / Carrier Ethernet 雲端架構對比</text>

          {/* Left: Full Mesh Leased Line */}
          <rect x="20" y="44" width="348" height="316" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="194" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b91c1c">Leased Line 全網狀專線（4 據點需 6 條）</text>

          {/* 6 lines */}
          <line x1="95" y1="125" x2="293" y2="125" stroke="#b91c1c" strokeWidth="2" />
          <line x1="95" y1="265" x2="293" y2="265" stroke="#b91c1c" strokeWidth="2" />
          <line x1="95" y1="125" x2="95" y2="265" stroke="#b91c1c" strokeWidth="2" />
          <line x1="293" y1="125" x2="293" y2="265" stroke="#b91c1c" strokeWidth="2" />
          <line x1="95" y1="125" x2="293" y2="265" stroke="#b91c1c" strokeWidth="2" />
          <line x1="293" y1="125" x2="95" y2="265" stroke="#b91c1c" strokeWidth="2" />

          {[
            { x: 95, y: 125, t: 'Site A' },
            { x: 293, y: 125, t: 'Site B' },
            { x: 95, y: 265, t: 'Site C' },
            { x: 293, y: 265, t: 'Site D' },
          ].map((s) => (
            <g key={s.t}>
              <rect x={s.x - 36} y={s.y - 20} width="72" height="40" rx="6" fill="#fef2f2" stroke="#b91c1c" strokeWidth="1.8" />
              <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#7f1d1d">{s.t}</text>
            </g>
          ))}
          <text x="194" y="318" textAnchor="middle" fontSize="11.5" fill="#475569">線路數公式：N(N-1)/2（N=4 -&gt; 6 條）</text>
          <text x="194" y="338" textAnchor="middle" fontSize="11" fill="#b91c1c">各端須 CSU/DSU、企業自管、成本極高</text>

          {/* Right: PSDN Cloud */}
          <rect x="392" y="44" width="348" height="316" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="566" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#15803d">PSDN / Carrier Ethernet（4 據點僅需 4 條）</text>

          {/* Cloud */}
          <ellipse cx="566" cy="195" rx="76" ry="44" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
          <text x="566" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">PSDN / Carrier</text>
          <text x="566" y="208" textAnchor="middle" fontSize="11" fill="#1e40af">Cloud Core</text>

          {/* 4 access lines to POP */}
          <line x1="468" y1="125" x2="520" y2="165" stroke="#15803d" strokeWidth="2.4" />
          <line x1="664" y1="125" x2="612" y2="165" stroke="#15803d" strokeWidth="2.4" />
          <line x1="468" y1="265" x2="520" y2="225" stroke="#15803d" strokeWidth="2.4" />
          <line x1="664" y1="265" x2="612" y2="225" stroke="#15803d" strokeWidth="2.4" />

          {/* POP dots */}
          {[
            [520, 165],
            [612, 165],
            [520, 225],
            [612, 225],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="5" fill="#15803d" />
            </g>
          ))}
          <text x="566" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="#15803d">各點單線連至最近 POP</text>

          {[
            { x: 468, y: 125, t: 'Site A' },
            { x: 664, y: 125, t: 'Site B' },
            { x: 468, y: 265, t: 'Site C' },
            { x: 664, y: 265, t: 'Site D' },
          ].map((s) => (
            <g key={s.t}>
              <rect x={s.x - 36} y={s.y - 20} width="72" height="40" rx="6" fill="#ecfdf3" stroke="#15803d" strokeWidth="1.8" />
              <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">{s.t}</text>
            </g>
          ))}
          <text x="566" y="318" textAnchor="middle" fontSize="11.5" fill="#475569">新增第 5 據點僅需加 1 條線至 POP</text>
          <text x="566" y="338" textAnchor="middle" fontSize="11" fill="#15803d">共享骨幹享經濟規模、電信商維運、高彈性</text>
        </svg>
      );

    case 'mpls_lsp':
      return (
        <svg viewBox="0 0 760 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MPLS Label-Switched Path 與封包標頭示意圖">
          <defs>
            <marker id="arr-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b3a63" />
            </marker>
          </defs>
          <rect width="760" height="380" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">MPLS 封包標籤位置與 Label-Switched Path（LSP）交換流程圖</text>

          {/* Packet Header Structure */}
          <rect x="20" y="44" width="720" height="86" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="36" y="66" fontSize="12.5" fontWeight="700" fill="#1b3a63">1. MPLS 封包結構（Ch10 P42：MPLS Label 夾於 Frame Header 與 IP Packet Header 之間）</text>
          <rect x="65" y="80" width="150" height="36" fill="#e2e8f0" stroke="#475569" />
          <text x="140" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">Frame Header (L2)</text>
          <rect x="215" y="80" width="150" height="36" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
          <text x="290" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">MPLS Label (L2.5)</text>
          <rect x="365" y="80" width="165" height="36" fill="#dbeafe" stroke="#1d4ed8" />
          <text x="447" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">IP Packet Header (L3)</text>
          <rect x="530" y="80" width="165" height="36" fill="#f1f5f9" stroke="#64748b" />
          <text x="612" y="102" textAnchor="middle" fontSize="12" fill="#334155">TCP/UDP + Data</text>

          {/* LSP Flow */}
          <rect x="20" y="148" width="720" height="214" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="36" y="172" fontSize="12.5" fontWeight="700" fill="#1b3a63">2. Label-Switched Path（LSP）轉送流程</text>

          <rect x="36" y="216" width="80" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" />
          <text x="76" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">Site A</text>

          <line x1="116" y1="238" x2="152" y2="238" stroke="#1b3a63" strokeWidth="2" markerEnd="url(#arr-m)" />
          <text x="134" y="226" textAnchor="middle" fontSize="10" fill="#475569">IP 封包</text>

          {/* Ingress LER */}
          <rect x="158" y="206" width="114" height="64" rx="8" fill="#1b3a63" />
          <text x="215" y="232" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">Ingress LER</text>
          <text x="215" y="250" textAnchor="middle" fontSize="10" fill="#fde68a">貼上 Label: 123</text>

          <line x1="272" y1="238" x2="328" y2="238" stroke="#d97706" strokeWidth="3" markerEnd="url(#arr-m)" />
          <text x="300" y="225" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">Label 123</text>

          {/* Core LSR */}
          <rect x="334" y="206" width="124" height="64" rx="8" fill="#0f766e" />
          <text x="396" y="230" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">Core LSR</text>
          <text x="396" y="247" textAnchor="middle" fontSize="10" fill="#ccfbf1">僅查短 Label 表</text>
          <text x="396" y="261" textAnchor="middle" fontSize="10" fill="#fde68a">換成 Label: 456</text>

          <line x1="458" y1="238" x2="514" y2="238" stroke="#d97706" strokeWidth="3" markerEnd="url(#arr-m)" />
          <text x="486" y="225" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">Label 456</text>

          {/* Egress LER */}
          <rect x="520" y="206" width="114" height="64" rx="8" fill="#1b3a63" />
          <text x="577" y="232" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">Egress LER</text>
          <text x="577" y="250" textAnchor="middle" fontSize="10" fill="#fde68a">移除 Label</text>

          <line x1="634" y1="238" x2="664" y2="238" stroke="#1b3a63" strokeWidth="2" markerEnd="url(#arr-m)" />

          <rect x="668" y="216" width="58" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" />
          <text x="697" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">Site B</text>

          {/* Label Table preview */}
          <rect x="200" y="294" width="380" height="52" rx="6" fill="#fefce8" stroke="#fde047" />
          <text x="390" y="315" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#713f12">
            核心優勢：預先建立 LSP（支援 VoIP/視訊高優先 QoS 流量工程）
          </text>
          <text x="390" y="335" textAnchor="middle" fontSize="11" fill="#854d0e">
            Core LSR 免去逐封包重複執行 3 階段 IP 查表，大幅降低 CPU 運算負荷
          </text>
        </svg>
      );

    case 'skype_p2p':
      return (
        <svg viewBox="0 0 760 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skype 混合式 P2P 架構圖">
          <defs>
            <marker id="arr-sk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b3a63" />
            </marker>
          </defs>
          <rect width="760" height="380" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">Skype 混合式 P2P（Hybrid P2P）運作架構圖</text>

          {/* Central Login Server */}
          <rect x="290" y="48" width="180" height="54" rx="8" fill="#1b3a63" />
          <text x="380" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">Login Server（集中式）</text>
          <text x="380" y="90" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">僅負責帳號登入驗證</text>

          {/* Supernodes overlay */}
          <rect x="130" y="136" width="500" height="96" rx="12" fill="#eff6ff" stroke="#2563eb" strokeDasharray="5,4" />
          <text x="380" y="156" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
            分散式 Supernodes 覆蓋網路（由高頻寬、具公有 IP 之一般用戶電腦擔任）
          </text>

          {[
            { x: 220, y: 194, label: 'Supernode 1' },
            { x: 380, y: 194, label: 'Supernode 2' },
            { x: 540, y: 194, label: 'Supernode 3' },
          ].map((sn) => (
            <g key={sn.label}>
              <rect x={sn.x - 52} y={sn.y - 18} width="104" height="36" rx="18" fill="#2563eb" />
              <text x={sn.x} y={sn.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">{sn.label}</text>
            </g>
          ))}
          <line x1="272" y1="194" x2="328" y2="194" stroke="#1d4ed8" strokeWidth="1.8" />
          <line x1="432" y1="194" x2="488" y2="194" stroke="#1d4ed8" strokeWidth="1.8" />

          {/* Ordinary Nodes */}
          <rect x="90" y="290" width="150" height="50" rx="8" fill="#ecfdf3" stroke="#15803d" strokeWidth="2" />
          <text x="165" y="313" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">Ordinary Node A</text>
          <text x="165" y="330" textAnchor="middle" fontSize="10.5" fill="#15803d">(Caller 發話端)</text>

          <rect x="520" y="290" width="150" height="50" rx="8" fill="#ecfdf3" stroke="#15803d" strokeWidth="2" />
          <text x="595" y="313" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">Ordinary Node B</text>
          <text x="595" y="330" textAnchor="middle" fontSize="10.5" fill="#15803d">(Callee 受話端)</text>

          {/* Arrows */}
          <path d="M 120 290 Q 60 150 286 78" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4,3" markerEnd="url(#arr-sk)" />
          <text x="82" y="170" fontSize="10.5" fontWeight="700" fill="#475569">1. 登入驗證</text>

          <line x1="185" y1="290" x2="215" y2="214" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#arr-sk)" />
          <text x="242" y="264" fontSize="10.5" fontWeight="700" fill="#1d4ed8">2. 查詢 B 的位置</text>

          <line x1="575" y1="290" x2="545" y2="214" stroke="#1d4ed8" strokeWidth="1.6" strokeDasharray="4,3" />
          <text x="595" y="264" fontSize="10" fill="#475569">狀態註冊</text>

          {/* Direct P2P Voice/Video */}
          <line x1="240" y1="315" x2="515" y2="315" stroke="#15803d" strokeWidth="3.2" markerEnd="url(#arr-sk)" markerStart="url(#arr-sk)" />
          <text x="380" y="305" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">3. 直接 P2P 加密語音／視訊傳輸</text>
          <text x="380" y="336" textAnchor="middle" fontSize="10.5" fill="#64748b">（若雙方皆受嚴格 NAT 阻擋，改由 Supernode 中繼）</text>
        </svg>
      );

    case 'switch_rstp':
      return (
        <svg viewBox="0 0 760 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ethernet Switch 階層拓樸與 RSTP 備援示意圖">
          <rect width="760" height="390" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">Ethernet Switch 階層拓樸（Hierarchy）與 RSTP（802.1w）防迴圈圖</text>

          {/* Left: Topology */}
          <rect x="20" y="44" width="440" height="328" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="36" y="68" fontSize="12.5" fontWeight="700" fill="#1b3a63">階層式交換網路＋備援線路（Backup Link）</text>

          {/* Root Switch */}
          <rect x="180" y="84" width="120" height="42" rx="6" fill="#1b3a63" />
          <text x="240" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Root Switch A</text>

          {/* Lower Switches */}
          <rect x="65" y="196" width="110" height="42" rx="6" fill="#0f766e" />
          <text x="120" y="221" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Switch B</text>

          <rect x="305" y="196" width="110" height="42" rx="6" fill="#0f766e" />
          <text x="360" y="221" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Switch C</text>

          {/* Primary links */}
          <line x1="210" y1="126" x2="120" y2="196" stroke="#15803d" strokeWidth="2.8" />
          <text x="132" y="156" fontSize="10.5" fontWeight="700" fill="#15803d">主線路 (Active)</text>

          <line x1="270" y1="126" x2="360" y2="196" stroke="#15803d" strokeWidth="2.8" />
          <text x="348" y="156" fontSize="10.5" fontWeight="700" fill="#15803d">主線路</text>

          {/* Backup link with RSTP Blocked */}
          <line x1="175" y1="217" x2="305" y2="217" stroke="#d97706" strokeWidth="2.4" strokeDasharray="6,4" />
          <rect x="200" y="203" width="80" height="26" rx="4" fill="#fef2f2" stroke="#b91c1c" />
          <text x="240" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">RSTP Block</text>
          <text x="240" y="246" textAnchor="middle" fontSize="10.5" fill="#b45309">備援線路（平時停用防 Loop 風暴）</text>

          {/* Hosts */}
          <line x1="95" y1="238" x2="95" y2="288" stroke="#64748b" strokeWidth="1.8" />
          <line x1="145" y1="238" x2="145" y2="288" stroke="#64748b" strokeWidth="1.8" />
          <line x1="360" y1="238" x2="360" y2="288" stroke="#64748b" strokeWidth="1.8" />
          <rect x="65" y="288" width="60" height="30" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="95" y="307" textAnchor="middle" fontSize="10.5" fill="#1e293b">PC 1</text>
          <rect x="132" y="288" width="60" height="30" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="162" y="307" textAnchor="middle" fontSize="10.5" fill="#1e293b">PC 2</text>
          <rect x="330" y="288" width="60" height="30" rx="5" fill="#f1f5f9" stroke="#64748b" />
          <text x="360" y="307" textAnchor="middle" fontSize="10.5" fill="#1e293b">Server</text>

          <text x="240" y="352" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1b3a63">
            若主線路斷線（單點故障）-&gt; RSTP 自動將備援埠轉為 Forwarding
          </text>

          {/* Right: Switch Table */}
          <rect x="476" y="44" width="264" height="328" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="492" y="68" fontSize="12.5" fontWeight="700" fill="#1b3a63">Switch B 交換表（Switch Table）</text>
          <text x="492" y="88" fontSize="11" fill="#475569">每一個 MAC 位址僅出現一次，對應唯一 Port</text>

          <rect x="492" y="104" width="232" height="28" fill="#1b3a63" />
          <text x="550" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">MAC Address</text>
          <text x="680" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">Port</text>

          {[
            ['AA-11-22-01 (PC1)', 'Port 1'],
            ['AA-11-22-02 (PC2)', 'Port 2'],
            ['BB-99-88-FF (Srv)', 'Port 3 (Up)'],
          ].map(([mac, port], idx) => (
            <g key={mac}>
              <rect x="492" y={132 + idx * 30} width="232" height="30" fill={idx % 2 === 0 ? '#f8fafc' : '#ffffff'} stroke="#cbd5e1" />
              <text x="502" y={151 + idx * 30} fontSize="11" fontFamily="Consolas" fill="#1e293b">{mac}</text>
              <text x="680" y={151 + idx * 30} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">{port}</text>
            </g>
          ))}

          <rect x="492" y="242" width="232" height="110" rx="6" fill="#fefce8" stroke="#fde047" />
          <text x="504" y="264" fontSize="11.5" fontWeight="700" fill="#854d0e">核心差異對比：</text>
          <text x="504" y="284" fontSize="11" fill="#713f12">1. 單一樹狀路徑 -&gt; 有單點故障</text>
          <text x="504" y="304" fontSize="11" fill="#713f12">2. 直接加備援線 -&gt; 廣播風暴</text>
          <text x="504" y="324" fontSize="11" fill="#713f12">3. 啟用 802.1w RSTP -&gt; 平時封鎖</text>
          <text x="504" y="342" fontSize="11" fill="#713f12">   迴圈，故障時毫秒級切換恢復</text>
        </svg>
      );

    case 'pstn_elements':
      return (
        <svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PSTN 四大元件架構圖">
          <rect width="760" height="340" fill="#f8fafc" rx="8" />
          <text x="20" y="28" fontSize="15" fontWeight="700" fill="#1b3a63">PSTN（公眾交換電話網路）四大元件（Elements）架構圖</text>

          {/* Element 1: CPE Left */}
          <rect x="26" y="114" width="112" height="68" rx="8" fill="#ecfdf3" stroke="#15803d" strokeWidth="2" />
          <text x="82" y="142" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#14532d">1. CPE</text>
          <text x="82" y="160" textAnchor="middle" fontSize="10.5" fill="#15803d">用戶端設備</text>
          <text x="82" y="174" textAnchor="middle" fontSize="9.5" fill="#475569">(電話 / PBX / Modem)</text>

          {/* Element 2: Access Line Left */}
          <line x1="138" y1="148" x2="222" y2="148" stroke="#d97706" strokeWidth="3" />
          <text x="180" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">2. Access Line</text>
          <text x="180" y="142" textAnchor="middle" fontSize="9.5" fill="#78350f">(Local Loop)</text>
          <text x="180" y="168" textAnchor="middle" fontSize="9.5" fill="#64748b">1-pair 銅線</text>

          {/* Element 3: Switch Left */}
          <rect x="222" y="110" width="106" height="76" rx="8" fill="#1b3a63" />
          <text x="275" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">3. Switch</text>
          <text x="275" y="156" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">End Office</text>
          <text x="275" y="172" textAnchor="middle" fontSize="9.5" fill="#fde68a">端局交換機</text>

          {/* Element 4: Trunk Lines */}
          <line x1="328" y1="138" x2="432" y2="138" stroke="#2563eb" strokeWidth="3.5" />
          <line x1="328" y1="148" x2="432" y2="148" stroke="#2563eb" strokeWidth="3.5" />
          <line x1="328" y1="158" x2="432" y2="158" stroke="#2563eb" strokeWidth="3.5" />
          <text x="380" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">4. Trunk Lines</text>
          <text x="380" y="131" textAnchor="middle" fontSize="10" fill="#1e40af">中繼幹線（多工光纖）</text>
          <text x="380" y="182" textAnchor="middle" fontSize="10" fill="#475569">承載大量並行通話</text>

          {/* Element 3: Switch Right */}
          <rect x="432" y="110" width="106" height="76" rx="8" fill="#1b3a63" />
          <text x="485" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">3. Switch</text>
          <text x="485" y="156" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">End Office</text>
          <text x="485" y="172" textAnchor="middle" fontSize="9.5" fill="#fde68a">端局交換機</text>

          {/* Element 2: Access Line Right */}
          <line x1="538" y1="148" x2="622" y2="148" stroke="#d97706" strokeWidth="3" />
          <text x="580" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">2. Access Line</text>
          <text x="580" y="142" textAnchor="middle" fontSize="9.5" fill="#78350f">(Local Loop)</text>

          {/* Element 1: CPE Right */}
          <rect x="622" y="114" width="112" height="68" rx="8" fill="#ecfdf3" stroke="#15803d" strokeWidth="2" />
          <text x="678" y="142" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#14532d">1. CPE</text>
          <text x="678" y="160" textAnchor="middle" fontSize="10.5" fill="#15803d">用戶端設備</text>
          <text x="678" y="174" textAnchor="middle" fontSize="9.5" fill="#475569">(受話端電話機)</text>

          {/* Summary Bar */}
          <rect x="26" y="232" width="708" height="82" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="44" y="258" fontSize="12" fontWeight="700" fill="#1b3a63">運作特性（電路交換 Circuit Switching）：</text>
          <text x="44" y="280" fontSize="11.5" fill="#334155">1. 通話建立前由各級 Switches 透過 Trunk Lines 串接一條專屬端對端實體電路。</text>
          <text x="44" y="300" fontSize="11.5" fill="#334155">2. 通話期間線路與頻寬獨佔，通話結束後立即釋放供其他用戶使用。</text>
        </svg>
      );
  }
};
