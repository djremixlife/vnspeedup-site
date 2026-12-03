// 合作案例：來源是 Notion「越南跨境案例資料庫」（Andy Wiki，collection 40dff529…）
// 照片在 public/images/cases/。越南星城 online（遊戲網紅行銷）先不放：遊戲類偏灰色，等 Andy 決定。
export type CaseType = '跨境電商' | '品牌行銷' | '活動展演';

export interface Case {
  name: string;
  type: CaseType;
  desc: string;
  img: string;
  /** 直式照片：裁切時對齊上方，避免切到臉 */
  portrait?: boolean;
  /** 橫幅圖：整張顯示不裁切（字才不會被切掉） */
  contain?: boolean;
  /** 出現在哪些服務頁 */
  services: string[];
}

export const caseTypes: CaseType[] = ['活動展演', '跨境電商', '品牌行銷'];

export const cases: Case[] = [
  { name: '台灣上市化工集團經銷商活動', type: '活動展演', desc: '企業經銷商活動企劃與執行，胡志明、河內兩地舉辦。', img: 'chemical-dealer-event', services: ['event-planning'] },
  { name: '駐胡志明市台北經濟文化辦事處觀光處', type: '活動展演', desc: '台越觀光推廣交流晚宴。', img: 'taiwan-tourism-dinner', services: ['event-planning'] },
  { name: '越南平陽省台灣商會', type: '活動展演', desc: '中秋台灣夜市美食節活動。', img: 'binh-duong-mid-autumn', services: ['event-planning'] },
  { name: 'Mayskin 優若美', type: '跨境電商', desc: '醫療美容產品越南跨境電商。', img: 'mayskin', portrait: true, services: ['brand-operation'] },
  { name: 'Mollifix 瑪莉菲絲', type: '跨境電商', desc: '瑜伽服飾品牌越南跨境電商。', img: 'mollifix', services: ['brand-operation'] },
  { name: 'Mouri 美體品牌', type: '跨境電商', desc: '自有品牌越南電商。', img: 'mouri', services: ['brand-operation'] },
  { name: 'DV 笛絲薇夢（麗彤生醫）', type: '跨境電商', desc: '生醫美容保健保養品越南跨境電商。', img: 'deesse-vivante', contain: true, services: ['brand-operation'] },
  { name: 'Cofit 健康保健品牌', type: '跨境電商', desc: '保健品牌越南跨境電商。', img: 'cofit', contain: true, services: ['brand-operation'] },
  { name: 'Takeway 黑隼機車周邊', type: '跨境電商', desc: '機車用品品牌越南跨境電商。', img: 'takeway', services: ['brand-operation'] },
  { name: 'Rakuten 越南日本樂天', type: '品牌行銷', desc: '購物 App 越南網紅行銷。', img: 'rakuten', portrait: true, services: ['brand-operation'] },
  { name: 'Yoya 優雅連鎖復健科診所', type: '品牌行銷', desc: '越南連鎖診所網路行銷。', img: 'yoya', services: ['brand-operation'] },
  { name: 'Dwell 首望越南房地產', type: '品牌行銷', desc: '越南房產公司網路推廣。', img: 'dwell', contain: true, services: ['brand-operation'] },
];

/** 首頁放的 6 個：先放真實活動照，再放品牌 */
export const featuredCases = [0, 1, 2, 3, 10, 4].map((i) => cases[i]);

export const casesFor = (serviceSlug: string) => cases.filter((c) => c.services.includes(serviceSlug));
