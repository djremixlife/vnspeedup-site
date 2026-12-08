// 合作案例：來源是 Notion「越南跨境案例資料庫」＋ Drive「05_越南現在業務」的照片與影片截圖
// Andy 12/3 定：
// ①一律不具名（照 6/26「上市公司客戶當案例要低調」：不做 logo 牆、具名只放 Notion 名片）；有客戶 logo 的廣告圖不放
//   例外：政府單位（觀光處）可以具名，12/9 Andy 定；仍不放對方 logo
// ②只放有照片的案例（純文字清單「有放跟沒放一樣」）
// ③樂天、Yoya、首望這種一般公司放 VnSpeedUp；遊戲類放 limainow
// ④平陽中秋、觀光處晚宴兩站都能放，但照片要不同；兩站不能出現同一張照片
export interface PhotoCase {
  name: string;
  type: CaseType;
  desc: string;
  img: string;
  services: string[];
}
export type CaseType = '活動展演' | '品牌行銷' | '影像拍攝';
export const caseTypes: CaseType[] = ['活動展演', '品牌行銷', '影像拍攝'];

export const photoCases: PhotoCase[] = [
  // 化工集團：Drive「20240524_Chimei event」場佈照 IMG_4945
  { name: '台灣上市化工集團', type: '活動展演', desc: '經銷商大會企劃執行，胡志明、河內兩地舉辦', img: 'chemical-dealer-event', services: ['event-planning'] },
  // 觀光處：Notion 案例庫的大合照（limainow 用的是別張）。政府單位可以具名（2026-12-09 Andy：政府不會在意，剛好有背書），名稱照 Notion 案例庫
  { name: '駐胡志明市台北經濟文化辦事處觀光處', type: '活動展演', desc: '推廣台灣觀光的台越交流晚宴', img: 'taiwan-tourism-dinner', services: ['event-planning'] },
  // 平陽中秋：Drive「平陽晚會_20230924／魔術師」影片截圖
  { name: '越南台灣商會', type: '活動展演', desc: '中秋台灣夜市美食節的舞台節目與現場執行', img: 'binh-duong-mid-autumn', services: ['event-planning'] },
  { name: '日系購物 App', type: '品牌行銷', desc: '越南網紅合作與短影音推廣', img: 'shopping-app-influencer', services: ['brand-operation'] },
  { name: '越南連鎖復健科診所', type: '品牌行銷', desc: '診所網路行銷與社群經營', img: 'clinic-marketing', services: ['brand-operation'] },
  // 房產：首望 DWELL 官網 isnila.com 首頁截圖（12/3 Andy：不放他本人的影片畫面，對方同意放網站截圖）
  { name: '越南房地產公司', type: '品牌行銷', desc: '官網建置維運、房產投資影片與網路推廣', img: 'real-estate-marketing', services: ['brand-operation'] },
  // 影像拍攝：Drive「越南影像拍攝作品」158／159／160／2778／2791
  { name: '越南咖啡工廠', type: '影像拍攝', desc: '原料、製程到出貨的工廠介紹影片，含空拍', img: 'film-coffee-factory', services: ['factory-photography'] },
  { name: '越南精密加工工廠', type: '影像拍攝', desc: '縫紉機零件加工廠的設備與製程介紹影片', img: 'film-precision-machining', services: ['factory-photography'] },
  { name: '越南金屬包裝工廠', type: '影像拍攝', desc: '自動化產線製造流程影片，含空拍', img: 'film-metal-packaging', services: ['factory-photography'] },
  { name: '越南咖啡設備展', type: '影像拍攝', desc: '展會現場與沖煮示範的紀錄影片', img: 'film-coffee-expo', services: ['factory-photography'] },
  { name: '餐飲品牌活動', type: '影像拍攝', desc: '試吃與抽獎活動的現場紀錄影片', img: 'film-dining-event', services: ['factory-photography'] },
];

/** 首頁放 3 個，三種類型各一 */
export const featuredCases = ['chemical-dealer-event', 'shopping-app-influencer', 'film-coffee-factory'].map(
  (img) => photoCases.find((c) => c.img === img)!,
);

export const casesFor = (serviceSlug: string) => photoCases.filter((c) => c.services.includes(serviceSlug));
