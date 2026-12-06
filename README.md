# 慢焙甜室 Slow Bake Studio — 香港特色蛋糕小店網站

純傳統多頁 HTML + CSS + JavaScript 靜態網站（無 React / 無須 Build），可直接部署到 Vercel 並綁定自訂域名。

## 檔案結構

```text
slowbake-hk/
├── index.html          # 首頁
├── products.html       # 產品頁（支援分類篩選及 6吋/8吋 價錢切換）
├── about.html          # 自我介紹（主理人故事、食材、大坑門市資訊）
├── sitemap.xml         # SEO 網站地圖
├── robots.txt          # 搜尋引擎爬蟲設定
├── vercel.json         # Vercel 乾淨網址設定（/products, /about）
├── css/
│   └── style.css       # 共用樣式表
├── js/
│   └── main.js         # 手機選單、產品篩選、尺寸切換、GTM dataLayer 事件
└── images/             # 網站圖片
```

## 上線前 3 個必改設定

### 1. 更換真實 WhatsApp 號碼
目前預設使用佔位號碼 `85265420000`（顯示為 `+852 6542 xxxx`）。
請用編輯器搜尋並取代以下兩個部分：
- 搜尋 `85265420000` → 改為你的真實 11 位號碼（例如 `85265421234`），包含 `index.html`、`products.html`、`about.html` 及 `js/main.js`
- 搜尋 `6542 xxxx` → 改為真實顯示號碼

### 2. 更換你的自訂網址（Vercel Custom Domain）
目前預設域名為 `https://slowbake.hk`。
請全域搜尋 `https://slowbake.hk`，改為你購買的正式網址（例如 `https://yourcakeshop.hk`），涵蓋：
- 3 頁 HTML 的 `canonical`、`og:url`、`og:image` 及 `JSON-LD`
- `sitemap.xml` 及 `robots.txt`

### 3. 接駁 Google Tag Manager (GTM) 與 GA4 `whatsapp_click` 事件
網站已預先初始化 `window.dataLayer`，並在 3 頁 HTML 的 `<head>` 與 `<body>` 預留了 GTM 程式碼註解：
1. 在 `index.html`、`products.html`、`about.html` 搜尋 `GTM-XXXXXXX`，填入你的 GTM Container ID 並取消註解。
2. 在 GTM 後台建立自訂事件觸發條件（Custom Event Trigger）：
   - **事件名稱**：`whatsapp_click`
3. 建立 **Google Analytics: GA4 事件** 代碼（Tag），事件名稱設為 `whatsapp_click`，並可選擇擷取以下 Data Layer 變數：
   - `whatsapp_location`（點擊位置，如 `hero_cta`、`product_card`、`floating_button`）
   - `product_name`（蛋糕名稱）
   - `product_size`（蛋糕尺寸，如 `6吋`、`8吋`）
   - `product_price`（價錢數字）
   - `page_path`（所在頁面路徑）

## 部署到 Vercel

1. 將整個資料夾上載至 GitHub，或直接安裝 Vercel CLI 在資料夾內執行 `vercel --prod`。
2. `vercel.json` 已開啟 `"cleanUrls": true`，網址會自動支援 `/products` 與 `/about`（同時保留 `.html` 相容性）。
3. 在 Vercel 專案 **Settings → Domains** 加入你的自訂網址並完成 DNS 設定即可。
