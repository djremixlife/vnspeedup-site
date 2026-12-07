// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflareRedirects, { isPreview } from './src/integrations/cloudflare-redirects.mjs';

// 舊站（WordPress，2020～2021）網址 → 新網址。
// GitHub Pages 不能做伺服器轉址，Astro 會產生帶 canonical 的轉址頁。
// 文章（31 篇整理中，被併掉的舊網址在下面轉址）、關於我們、常見問答、聯絡我們、/solutions/、/marketing-information/ 網址不變，不用轉。
const BRAND = '/solutions/brand-operation/';
const VISIT = '/solutions/vietnam-market-visit/';
const ARTICLES = '/marketing-information/';
const SHOP = '/如何在越南開店越南開店的注意事項/'; // 越南開店要準備的證照
const PLATFORMS = '/越南電商平台top4排名，探索2021年越南電商市場/'; // 越南電商平台比較與入駐方式
const RETAIL = '/2021年越南通路市場概述/'; // 越南零售通路現況
const DIGITAL = '/2021年越南行銷-越南資訊/'; // 越南數位行銷現況
const INFLUENCER = '/vietnam-influencer-marketing/'; // 越南網紅行銷

const redirects = {
  // 舊的電商服務頁（2020）→ 最接近的現行服務
  '/solutions/品牌代營運': BRAND,
  '/solutions/開店服務': BRAND,
  '/solutions/電商代銷': BRAND,
  '/solutions/電商平台代營運': BRAND,
  '/solutions/經銷代理開發': VISIT,
  // 舊站選單用的短網址
  '/品牌代營運': BRAND,
  '/開店服務': BRAND,
  '/電商代銷': BRAND,
  '/電商平台代營運': BRAND,
  '/經銷代理開發': VISIT,
  // 產業方案、舊「越南行銷」頁 → 服務總覽
  '/total-solution': '/solutions/',
  '/total-solution/食品行業': '/solutions/',
  '/total-solution/makeup': '/solutions/',
  '/total-solution/生活用品行業': '/solutions/',
  '/vietnam-marketing': '/solutions/',
  // 文章改過標題留下的舊網址（舊站 WordPress 自動 301，照搬）
  '/如何在越南開店在越南開餐廳要申請食品安全衛生': SHOP,
  // 2026-12-04 文章整併：食品衛生證書、GrabFood 兩篇併入「越南開店要準備的證照」
  '/想要在越南開店沒有哪麼容易知道餐廳要開食品衛': SHOP,
  '/越南grabfood註冊帳號攻略': SHOP,
  // 2026-12-05 文章整併：平台攻略 6 篇併入「越南電商平台比較與入駐方式」
  '/越南電商平台shopee、lazada、tiki新手攻略一2020': PLATFORMS,
  '/越南電商平台shopee、lazada、tiki新手攻略二2020': PLATFORMS,
  '/越南電商lazada攻略2020': PLATFORMS,
  '/越南電商tiki攻略2020': PLATFORMS,
  '/越南蝦皮shopee攻略2020': PLATFORMS,
  '/vietnam-shopee': PLATFORMS,
  // 2026-12-05 文章整併：通路、行銷、網紅
  '/越南通路前五名的越南超市': RETAIL,
  '/2021年越南電商通路與實體通路近況與機會': RETAIL,
  '/2021-2': DIGITAL,
  '/越南手機使用者行為分析，掌握行銷的第一步': DIGITAL,
  '/越南網紅對保養品市場影響力': INFLUENCER,
  '/越南化妝保養品市場2020':'/2021年越南化妝品市場，愛美的越南女性/',
  '/越南化妝品註冊攻略2020': '/越南化妝品聲報註冊攻略2020/',
  // 文章列表與分類
  '/blog': ARTICLES,
  '/category/uncategorized': ARTICLES,
  '/category/越南電商': ARTICLES,
  '/category/跨境電商': ARTICLES,
  '/category/電商代營運': ARTICLES,
  '/category/品牌代營運': ARTICLES,
  '/category/電商代銷': ARTICLES,
  '/category/跨境電商資訊': ARTICLES,
  '/category/越南跨境電商': ARTICLES,
  // 舊越文頁（2021）→ 新的越文介紹頁
  '/vi/vn-speedup-tieng-viet': '/vi/',
  '/vi/4130-2': '/vi/',
  '/vi/tu-van-hop-tac': '/vi/',
  '/vi/van-de-thuong-gap': '/vi/',
  '/vi/phuong-an-giai-quyet': '/vi/',
  '/vi/phuong-an-giai-quyet/nganh-thuc-pham-an-uong': '/vi/',
  '/vi/phuong-an-giai-quyet/nganh-my-pham-va-cham-soc-sac-dep': '/vi/',
  '/vi/cac-dich-vu-cua-thuong-mai-dien-tu-xuyen-bien-gioi': '/vi/',
  '/vi/cac-dich-vu-cua-thuong-mai-dien-tu-xuyen-bien-gioi/phat-trien-cac-dai-ly-phan-phoi': '/vi/',
  '/vi/cac-dich-vu-cua-thuong-mai-dien-tu-xuyen-bien-gioi/dich-vu-quan-ly-khi-mo-tiem-ban-hang-tren-kenh-thuong-mai-dien-tu': '/vi/',
  '/vi/cac-dich-vu-cua-thuong-mai-dien-tu-xuyen-bien-gioi/viec-quan-ly-kenh-thuong-mai-dien-tu': '/vi/',
  '/vi/cac-dich-vu-cua-thuong-mai-dien-tu-xuyen-bien-gioi/cac-dich-vu-dai-ly-thuong-mai-dien-tu': '/vi/',
  '/vi/cac-dich-vu-cua-thuong-mai-dien-tu-xuyen-bien-gioi/quan-ly-thuong-hieu': '/vi/',
};

export default defineConfig({
  site: 'https://vnspeedup.com',
  trailingSlash: 'always',
  redirects,
  // 正式版：轉址交給 Cloudflare 的 _redirects（真正 301），不產生轉址網頁；預覽版照舊產生
  build: { redirects: isPreview() },
  integrations: [
    cloudflareRedirects(redirects),
    sitemap({
      filter: (page) => !Object.keys(redirects).some((r) => decodeURI(page).replace(/\/$/, '').endsWith(r)),
    }),
  ],
});
