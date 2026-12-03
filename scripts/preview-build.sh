#!/bin/bash
# 臨時預覽版：放在 https://djremixlife.github.io/vnspeedup-site/ （子路徑），不會被 Google 收錄。
# 正式上線（vnspeedup.com）不用這支，改用 npm run build ＋ public/CNAME。
set -euo pipefail
cd "$(dirname "$0")/.."
BASE=/vnspeedup-site
PUBLIC_NOINDEX=1 npx astro build
# 臨時網址在子路徑底下，把站內絕對路徑補上前綴
find dist -name '*.html' -print0 | xargs -0 perl -pi -e "s#(href|src|content)=\"/(?!/|vnspeedup-site/)#\$1=\"$BASE/#g; s#url=/(?!vnspeedup-site/)#url=$BASE/#g"
rm -f dist/CNAME dist/googlec6859987ae763dbe.html
printf 'User-agent: *\nDisallow: /\n' > dist/robots.txt
touch dist/.nojekyll
echo "preview build ok"
