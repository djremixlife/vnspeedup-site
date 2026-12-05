// 服務頁資料。內容出自 Notion「VnSpeedUp 越南市場服務總覽」各服務頁（2026-09～10 版）。
// 2026-12-03 Andy 定：服務頁只放「參考起價」一行，完整價格表留給報價時用（詳細價格在 Notion 各服務頁）。
// 首頁、服務總覽、頁尾、流程表都從這裡讀；新增服務＝在這裡加一筆。

export type Step = 'assess' | 'setup' | 'operate' | 'scale';

export const steps: { key: Step; no: string; title: string; desc: string }[] = [
  { key: 'assess', no: '01', title: '評估市場', desc: '還沒出國先試水溫，要不要落地實地看過再決定' },
  { key: 'setup', no: '02', title: '落地設立', desc: '' },
  { key: 'operate', no: '03', title: '營運行銷', desc: '' },
  { key: 'scale', no: '04', title: '擴大規模', desc: '代工採購、進出口與貿易合作' },
];

// kind：清單要用什麼符號。不寫＝打勾（適合對象、包含項目）；risk＝風險、注意事項（驚嘆號）；fact＝市場資料（不加符號）
export type Block = { title: string; text?: string[]; items?: string[]; kind?: 'risk' | 'fact' };
export type Table = { title?: string; head: string[]; rows: string[][]; notes?: string[] };

export type Service = {
  slug: string;
  step: Step;
  icon: string; // 對應 Icon.astro 的名稱
  name: string;
  seoTitle: string;
  description: string; // meta description
  summary: string; // 卡片用一句話
  position: string; // 頁首說明
  from: string | string[]; // 參考起價（大字，一行一個價格）
  fromNote?: string; // 價格下方的小字條件
  forWho?: string[];
  blocks: Block[];
  table?: Table; // 非價格的比較表（例：公司設立方式）
  process?: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: 'vietnam-market-visit',
    step: 'assess',
    icon: 'search',
    name: '市場考察陪同',
    seoTitle: '越南市場考察陪同｜顧問＋商務口譯 3–5 天實地走訪',
    description: '越南市場考察陪同：台灣顧問＋中越／英越商務口譯全程陪同 3–5 天，通路實地走訪、商務對象引薦、考察後市場報告，協助你用最短時間做出進場決策。',
    summary: '顧問＋雙語口譯陪同 3–5 天，走訪通路、對接在地商務夥伴。',
    position: '要不要落地，實地看過再決定：顧問與商務口譯協助企業赴越參訪 3–5 天，評估落地可行性',
    from: 'NT$55,000 起',
    fromNote: '3 天，未稅；機票、住宿、餐費自理',
    blocks: [
      { title: '行前準備（線上）', items: ['行前深度訪談，規劃考察行程與目標', '越南市場簡報：產業現況、消費習慣、法規概覽', '聯繫在地對象：通路商、配銷商、潛在合作夥伴（以約訪成立計）'] },
      { title: '在地陪同', items: ['胡志明、河內等地都可安排', '全程雙語陪同：中越／英越商務口譯', '通路實地走訪', '在地商務禮儀指導、交通與行程調度'] },
      { title: '考察後跟進', items: ['行程結束後 5–7 個工作天內交付拜訪紀錄與市場報告，含下一步建議', '後續媒合對象追蹤'] },
    ],
    process: ['來信說明目標與預算範圍，我們回覆建議行程與費用區間', '方案確認與簽約', '行前準備（簽約後約 3 週）', '在地考察', '交付報告'],
    related: ['vietnam-company-setup', 'vietnamese-in-taiwan-marketing'],
  },
  {
    slug: 'vietnam-company-setup',
    step: 'setup',
    icon: 'building',
    name: '公司設立・法務',
    seoTitle: '越南公司設立｜內資、外資五種設立方式與法務會計',
    description: '越南公司設立：內資、外資與併購等五種設立方式的耗時與適合情境比較，另有會計外帳、年度審計、法律顧問與廠辦空間支援。',
    summary: '內資、外資公司設立，會計、法律顧問與廠辦空間。',
    position: '從公司設立到開門營業，一站式落地：設立登記、法務會計、廠辦空間、開店代辦',
    from: 'USD 600 起',
    fromNote: '依設立方式不同',
    forWho: ['已規劃在越南設立公司，或正在評估', '需要法務、報關與帳務支援', '目標是品牌長期經營，不是短期走量或一次性出口'],
    blocks: [
      { title: '為什麼現在幾乎一定要設公司？', text: ['2025 年 7 月起，越南強化進出口與在地營運的稅務執行與產品審查。要長期經營越南市場，得在當地設立公司，才能合法開立金流帳戶、辦理進口報關與在地收款。'] },
      { kind: 'risk', title: '設立前要先知道的風險', items: ['台灣不是東協成員，出口越南關稅相對偏高', '法規與行政執行常調整，可能補件或延誤，建議預留緩衝', '以越南人名義設立內資公司最快也最省，但公司與銀行帳戶都登記在對方名下，控管風險最高', '內資轉外資的併購方式須實際驗資：資金會先匯入越南代表人名下的公司帳戶，到變更完成前公司仍登記在對方名下，人選務必審慎'] },
      { title: '設立後的支援', items: ['會計外帳、報稅、年度審計與秘書服務', '年度法律顧問：人資勞動、企業法務、財稅規劃', '廠辦與工業地產帶看、虛擬辦公室掛牌', '店面與辦公室裝修、開店代辦'] },
    ],
    table: {
      title: '五種設立方式',
      head: ['方式', '耗時', '取得證照', '適合情境'],
      rows: [
        ['純內資公司', '約 2 週', 'ERC', '有可信任的越南代表人，追求快與省'],
        ['純外資公司（自然人）', '約 2 個月', 'IRC＋ERC', '個人大額投資'],
        ['純外資公司（法人）', '約 2 個月', 'IRC＋ERC', '台灣母公司投資越南子公司'],
        ['內資設立 → 自然人併購', '約 2 個月', '外國人併購許可證', '個人名義想省時省錢，需有可信任的越南代表人'],
        ['內資設立 → 法人併購', '約 2 個月', '外國人併購許可證', '法人想壓低成本，需有可信任的越南代表人'],
      ],
      notes: ['設立外資公司前，要先確認營業項目是否開放外資經營'],
    },
    process: ['來信說明營業項目與資本額，我們回覆適合的設立方式與費用', '簽約後提供文件清單，逐項指導準備', '台灣端文件由你辦理公證與認證（公證人 → 外交部 → 越南駐台辦事處）', '我們撰擬申請文件、名稱預查與送件，並與政府單位往來追蹤', '取得證照後協助開戶，銜接會計與年度申報'],
    related: ['vietnam-market-visit', 'brand-operation'],
  },
  {
    slug: 'brand-operation',
    step: 'operate',
    icon: 'trend',
    name: '品牌營運',
    seoTitle: '越南品牌營運｜電商平台、TikTok Shop 與在地行銷執行',
    description: '越南品牌營運：在地團隊承接平台銷售管理、TikTok Shop、粉專經營與越語客服、倉儲寄發貨，依品牌階段組合營運模組。',
    summary: '在地團隊承接日常營運：平台銷售、TikTok Shop、客服與倉儲。',
    position: '在越南承接品牌日常營運：平台銷售、內容、客服到倉儲',
    from: 'NT$30,000／月起',
    fromNote: '另加銷售抽成，六個月起約',
    blocks: [
      { title: '服務範圍', items: ['電商平台與品牌官網銷售管理：金流、物流、倉儲、客服', 'TikTok Shop 營運、短影音素材與網紅合作', '粉專經營、越語客服與行銷活動執行', '實體門市與據點：開店代辦、廠辦空間'], text: ['實際項目依品牌階段與產品評估，不是每項都要做。'] },
      { title: '合作前提', items: ['要把市場做起來，年度總投入多在 NT$200 萬以上（依產業而異），大部分是廣告與行銷預算', '營運要搭配廣告投放，沒有流量就難有成效', '前 3–6 個月是市場建立期，重點在驗證定位、累積數據', '越南是價格敏感市場，要願意依回饋調整定價與策略'] },
    ],
    process: ['來信簡述品牌、產品與目標', '回覆建議的營運模組與費用區間', '確認範圍與時程，正式報價', '上線執行，每月回報與調整'],
    related: ['vietnam-company-setup', 'event-planning'],
  },
  {
    slug: 'supply-chain',
    step: 'scale',
    icon: 'box',
    name: '供應鏈・進出口',
    seoTitle: '越南供應鏈｜成衣、化妝保養品代工、零組件採購與進出口報關',
    description: '越南供應鏈服務：成衣代工、化妝保養品代工、電容與漆包線等工業材料採購，以及台越雙邊進出口報關與物流。僅承接公司行號。',
    summary: '成衣、保養品代工，電子零組件採購與台越進出口報關。',
    position: '在越南找廠、驗廠、跟單，到台越雙邊進出口報關與物流',
    from: '看品項與數量報價',
    fromNote: '僅承接公司行號，不接個人代購或小量寄送',
    blocks: [
      { title: 'OEM／ODM 代工', items: ['成衣代工：合作工廠曾承接台灣知名內著品牌與歐洲精品代工，沒有設計圖可協助設計', '化妝保養品代工：要在越南販售，需以越南公司登記產品證'] },
      { title: '電子零組件・工業材料', text: ['電容、漆包線等零組件與材料，可安排試樣。詢問時請提供品項與規格書、預估用量、目標價。清單以外的品類也可以來信，我們依供應商網絡評估。'] },
      { title: '進出口報關與物流', text: ['適合已有實際出貨需求者。評估前請提供公司資訊、產品資訊與 HS Code（沒有的話給產品英文或越文名稱與照片）、數量與貨值、運輸方式。'] },
    ],
    process: ['提供公司資訊與需求資料', '評估可行性並報價', '簽約後安排打樣或報關'],
    related: ['vietnam-company-setup', 'factory-photography'],
  },
  {
    slug: 'vietnam-website-seo',
    step: 'operate',
    icon: 'globe',
    name: '越文網站＋SEO',
    seoTitle: '越文網站與越南 SEO｜讓越南買家與代理商搜尋得到你',
    description: '越文官網建置、越文 SEO 文章維運與廣告投放引薦，讓越南買家與代理商搜尋得到你。',
    summary: '越文官網、SEO 文章與廣告投放，建立越南市場的搜尋能見度。',
    position: '以越文官網與 SEO 建立越南市場的搜尋能見度，讓買家與代理商主動詢問',
    from: ['入門網站 NT$15,000 起', '雙語＋SEO NT$30,000 起'],
    fromNote: '雙語為中越雙語含 SEO 設定，皆未稅',
    forWho: ['在越南已有工廠或夥伴，但對外資料零散', '客戶多靠介紹，陌生詢問不穩定', '想找越南代理：網路上查不到，代理商就缺乏評估依據'],
    blocks: [
      { title: '網站建置', items: ['入門網站 NT$15,000 起（未稅）：一種語言、精簡頁數，適合先把公司資料放上網', '中越雙語＋SEO 設定 NT$30,000 起（未稅）：實際費用看語言數、頁數與需要的功能', '常見頁面：首頁、公司介紹、產品／服務、設備／工廠、品質保障、聯絡我們，頁數依需求', '上線後一週內可小幅修正一次', '不含素材拍攝與越文翻譯'] },
      { title: 'SEO 文章經營', text: ['依產業做關鍵字研究，每月撰寫越文產業文章並回報排名。我們建置的網站可直接執行，既有官網評估後也可以。', '費用：每月 NT$10,000 起，含 2 篇越文文章，合約至少六個月。'] },
      { title: '廣告投放（FB／Google）', text: ['想要立即曝光（常見於民生消費品）可搭配廣告。我們不開立廣告發票，會引薦配合的廣告夥伴執行。'] },
    ],
    process: ['來信簡述產業與需求', '回覆建議範圍與費用區間', '確認時程，正式報價', '上線、內容發布與驗收'],
    related: ['factory-photography', 'vietnamese-in-taiwan-marketing'],
  },
  {
    slug: 'vietnamese-in-taiwan-marketing',
    step: 'assess',
    icon: 'chat',
    name: '在台越南人行銷',
    seoTitle: '在台越南人行銷｜越文內容、越南社群經營與真人越文客服',
    description: '在台越南人行銷：越文內容在地化、越南籍成員深入在台越南社團、指定時段真人越文客服，月費制三個月起約。',
    summary: '越文內容、越南社群經營與真人客服，先打進在台越南人這塊市場。',
    position: '進越南之前，先從在台越南人市場開始，同時累積越南市場用得上的素材與口碑',
    from: 'NT$18,000–25,000／月',
    fromNote: '多數合作落在這個區間，三個月起約',
    blocks: [
      { kind: 'fact', title: '在台越南人市場', items: ['在台越南裔估約 40 萬人（含持居留證約 29.7 萬人與歷年歸化者，2025）', '越南留學生約 5.3 萬人，是台灣最大境外生來源', '主力 25–45 歲、有收入，重度使用 Facebook 社團，TikTok／IG 在年輕族群快速成長'], text: ['不是流量市場，而是靠母語信任與私訊互動成交的市場。資料來源：內政部移民署、教育部（2025）'] },
      { title: '服務內容', items: ['越文圖文與短影音：依越南人用語習慣改寫，不做直翻', '真人越文客服：指定時段真人回覆，其他時間自動回覆輔助', '越南籍成員進入在台越南社團發布互動（台灣帳號進不去），並可代管 FB／IG／TikTok／Threads', '每月成效回饋：詢問來源、客群反應'] },
    ],
    process: ['來信簡述產品與目標客群', '回覆建議合作範圍與費用區間', '確認回覆時段與內容量，正式報價', '上線執行，每月回饋與優化'],
    related: ['vietnam-website-seo', 'brand-operation'],
  },
  {
    slug: 'event-planning',
    step: 'operate',
    icon: 'star',
    name: '活動企劃・執行',
    seoTitle: '越南活動企劃執行｜代理商大會、產品發表、晚宴與展會',
    description: '越南活動企劃與執行：場地安排、中越英三語主持口譯、活動攝影錄影、現場控場。',
    summary: '場地安排、三語主持口譯、攝影錄影、現場控場。',
    position: '代理商大會、經銷商年會、產品發表、晚宴、開幕、展會與推廣活動，在地團隊執行',
    from: '活動攝影 NT$15,000 起',
    fromNote: '每半日；整場企劃看規模估價',
    blocks: [
      { title: '可承接項目', items: ['活動企劃與流程規劃', '場地勘查與統籌、燈光音響安排', '三語主持與商務翻譯（中／越／英）', '活動攝影、錄影與剪輯', '現場控場與人員調度'] },
    ],
    process: ['來信說明活動目標、規模、日期與預算', '回覆初步企劃方向與費用區間', '前置準備：場地、人員與器材', '活動當日執行', '交付影像與成果紀錄'],
    related: ['brand-operation', 'factory-photography'],
  },
  {
    slug: 'factory-photography',
    step: 'operate',
    icon: 'camera',
    name: '產品／工廠拍攝',
    seoTitle: '越南工廠拍攝｜工廠、設備、產品平面攝影與介紹影片',
    description: '越南工廠與產品拍攝：工廠環境、設備、產品細節的平面攝影與 3 分鐘內介紹影片，官網、型錄、簡報都用得上。',
    summary: '工廠、設備與產品的平面攝影和介紹影片。',
    position: '為越南工廠與企業拍攝照片與介紹影片，官網、型錄、簡報都用得上',
    from: ['平面攝影 NT$15,000 起', '介紹影片 NT$30,000 起'],
    fromNote: '平面每半日；影片含一日實地拍攝',
    blocks: [
      { title: '平面攝影', items: ['一位攝影師，含專業相機與燈具', '工廠環境、設備、產品細節', '胡志明市區免交通費，其他地區另計'] },
      { title: '工廠介紹影片', items: ['一日實地拍攝，含燈光與二名工作人員', '1 支 3 分鐘內的介紹影片，素材可再剪輯', '不含腳本與配音；可加購空拍'] },
    ],
    process: ['說明拍攝用途與地點', '確認範圍與時程，正式報價', '實地拍攝', '交付照片與影片'],
    related: ['vietnam-website-seo', 'event-planning'],
  },
];

export const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
export const servicePath = (slug: string) => `/solutions/${slug}/`;

// 流程表上「不是獨立服務頁」的標籤（Andy：不要畫地自限，清單外的合作也要留開口）
export const extraTags: Record<Step, { label: string; href: string }[]> = {
  assess: [],
  setup: [],
  operate: [],
  scale: [
    { label: '貿易媒合', href: '/聯絡我們/' },
    { label: '其他跨境合作', href: '/聯絡我們/' },
  ],
};
