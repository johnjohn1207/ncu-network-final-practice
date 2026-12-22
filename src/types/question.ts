export type ChapterId = 'Ch06' | 'Ch07' | 'Ch08' | 'Ch09' | 'Ch10' | 'Ch11' | 'Other';

export type QuestionSource = 'past_high_freq' | 'past_exam' | 'slide_new';

export type TabId = 'dashboard' | 'tf' | 'mcq' | 'essay' | 'diagram' | 'mock';

export const CHAPTER_META: Record<ChapterId, { label: string; shortTitle: string; slides: string }> = {
  Ch06: {
    label: 'Ch06 無線網路 (I)',
    shortTitle: '無線傳播、頻譜、CSMA/CA、MIMO',
    slides: '115-11 Ch06-Wireless Networks I',
  },
  Ch07: {
    label: 'Ch07 無線網路 (II)',
    shortTitle: '802.11i、802.1X、Evil Twin、dB、藍牙/NFC',
    slides: '115-11 Ch07-Wireless Networks II',
  },
  Ch08: {
    label: 'Ch08 TCP/IP (I)＋補充',
    shortTitle: 'Router 原理、ARP、Subnet、IPv4/IPv6、TCP/UDP',
    slides: '115-11 Ch08 ＋ Subnet 與 IPv6 補充教材',
  },
  Ch09: {
    label: 'Ch09 TCP/IP (II)',
    shortTitle: 'Subnetting、NAT、DNS/CDN、SNMP、IPsec/VPN、ICMP/OSPF/BGP',
    slides: '115-11 Ch09 TCP-IP Internetworks (II)',
  },
  Ch10: {
    label: 'Ch10 電信廣域網路',
    shortTitle: 'Last Mile、Leased Line/Carrier Ethernet/MPLS、WAN 最佳化、SDN',
    slides: '115-12 Ch10 Carrier Wide Area Networks 精簡版',
  },
  Ch11: {
    label: 'Ch11 網路應用',
    shortTitle: 'Email、VoIP (SIP/RTP)、HTTP、P2P/Skype、BitTorrent',
    slides: '115-12 Ch11 Network Applications',
  },
  Other: {
    label: '歷屆跨章／基礎回顧',
    shortTitle: 'Switch/RSTP、資安規劃、網管工具、PSTN',
    slides: '歷屆期末考古題庫（95 至 110 上）',
  },
};

export interface TrueFalseQuestion {
  id: string;
  chapter: ChapterId;
  source: QuestionSource;
  examRefs?: string;
  promptEn?: string;
  promptZh: string;
  answer: boolean;
  trapNote?: string;
  explanation: string;
  slideRef: string;
}

export interface McqQuestion {
  id: string;
  chapter: ChapterId;
  source: QuestionSource;
  examRefs?: string;
  prompt: string;
  codeOrTable?: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
  optionNotes: [string, string, string, string];
  slideRef: string;
}

export interface EssayQuestion {
  id: string;
  chapter: ChapterId;
  examRefs: string;
  frequency: string;
  title: string;
  prompt: string;
  keyPoints: string[];
  modelAnswer: string;
  commonMistakes?: string;
}

export type DiagramSvgKey =
  | 'router_ops'
  | 'ipsec_modes'
  | 'wireless_prop'
  | 'hidden_terminal'
  | 'psdn_vs_leased'
  | 'mpls_lsp'
  | 'skype_p2p'
  | 'switch_rstp'
  | 'pstn_elements';

export interface DiagramQuestion {
  id: string;
  chapter: ChapterId;
  examRefs: string;
  title: string;
  prompt: string;
  checklist: string[];
  svgKey: DiagramSvgKey;
  explanation: string;
}

export interface PracticeState {
  tfAnswers: Record<string, boolean>;
  mcqAnswers: Record<string, number>;
  essayDrafts: Record<string, string>;
  essayCheckedPoints: Record<string, number[]>;
  diagramCheckedPoints: Record<string, number[]>;
  diagramDrawings: Record<string, string>;
  bookmarks: Record<string, boolean>;
}
