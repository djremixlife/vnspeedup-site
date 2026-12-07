// 正式上線（Cloudflare Pages）用：把 astro.config 的 redirects 寫成 dist/_redirects，
// 讓舊網址拿到真正的 301（老K 2026-12-07 建議；網頁跳轉 meta refresh 不如 301 穩）。
// 同一條規則寫四行：中文原樣／百分比編碼 × 有沒有結尾斜線，不管 Cloudflare 用哪種比對都接得到。
// 臨時預覽（GitHub Pages，PUBLIC_NOINDEX=1）不能做伺服器轉址，所以照舊產生轉址網頁、不寫這個檔。
import { writeFile } from 'node:fs/promises';

export const isPreview = () => Boolean(process.env.PUBLIC_NOINDEX);

const withSlash = (p) => (p.endsWith('/') ? p : `${p}/`);
const noSlash = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export function buildRedirectLines(redirects) {
  const lines = [];
  const seen = new Set();
  for (const [from, to] of Object.entries(redirects)) {
    const target = encodeURI(to);
    for (const variant of [from, encodeURI(from)]) {
      for (const path of [noSlash(variant), withSlash(variant)]) {
        if (seen.has(path)) continue;
        seen.add(path);
        lines.push(`${path} ${target} 301`);
      }
    }
  }
  return lines;
}

export default function cloudflareRedirects(redirects) {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        if (isPreview()) return;
        // Search Console 驗證檔：Cloudflare 會把 .html 結尾 308 轉到沒有 .html 的網址，
        // Google 要原網址直接回 200，所以用 200（改寫、不轉址）把原網址接到同一個檔。
        const lines = [
          '/googlec6859987ae763dbe.html /googlec6859987ae763dbe 200',
          ...buildRedirectLines(redirects),
        ];
        await writeFile(new URL('_redirects', dir), lines.join('\n') + '\n', 'utf-8');
        logger.info(`_redirects：${Object.keys(redirects).length} 個舊網址、${lines.length} 行`);
      },
    },
  };
}
