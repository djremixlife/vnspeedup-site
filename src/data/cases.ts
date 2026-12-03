// 合作案例：來源是 Notion「越南跨境案例資料庫」（Andy Wiki，collection 40dff529…）
// Andy 12/3 定：①一律不具名（照 6/26「上市公司客戶當案例要低調」：不做 logo 牆、具名只放 Notion 名片）
// ②以活動照為主，有客戶 logo 的廣告圖不放 ③跟 limainow 官網不能用同一張照片、不能像同一家公司
//   → 品牌／網紅行銷類（樂天、診所、房產、遊戲）留給 limainow，這裡不放
export interface PhotoCase {
  name: string;
  type: string;
  desc: string;
  img: string;
  services: string[];
}

/** 有照片的案例：活動現場照＋我們拍的工廠／展會影片截圖（Drive「05_越南現在業務／越南影像拍攝作品」）
 *  平陽商會中秋、觀光處晚宴這兩個活動 limainow 官網已經在用，這裡不放 */
export const photoCases: PhotoCase[] = [
  { name: '台灣上市化工集團', type: '活動展演', desc: '經銷商大會企劃與執行，胡志明、河內兩地舉辦。', img: 'chemical-dealer-event', services: ['event-planning'] },
  { name: '越南咖啡工廠', type: '影像拍攝', desc: '原料、製程到出貨的工廠介紹影片，含空拍。', img: 'film-coffee-factory', services: ['factory-photography'] },
  { name: '越南精密加工工廠', type: '影像拍攝', desc: '縫紉機零件加工廠的設備與製程介紹影片。', img: 'film-precision-machining', services: ['factory-photography'] },
  { name: '越南金屬包裝工廠', type: '影像拍攝', desc: '自動化產線製造流程影片，含空拍。', img: 'film-metal-packaging', services: ['factory-photography'] },
  { name: '越南咖啡設備展', type: '影像拍攝', desc: '展會現場與沖煮示範的紀錄影片。', img: 'film-coffee-expo', services: ['factory-photography'] },
  { name: '餐飲品牌活動', type: '影像拍攝', desc: '試吃與抽獎活動的現場紀錄影片。', img: 'film-dining-event', services: ['factory-photography'] },
];

/** 沒有照片、只列文字的案例（不具名） */
export const textCases: { type: string; service: string; items: string[] }[] = [
  {
    type: '越南跨境電商',
    service: 'brand-operation',
    items: ['台灣醫美保養品牌', '台灣瑜伽服飾品牌', '台灣美體用品品牌', '台灣生醫保養品牌', '台灣保健食品品牌', '台灣機車用品品牌'],
  },
];

export const casesFor = (serviceSlug: string) => photoCases.filter((c) => c.services.includes(serviceSlug));
export const textCasesFor = (serviceSlug: string) => textCases.filter((c) => c.service === serviceSlug);
