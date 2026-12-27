# TinyByte Labs — 个人电子硬件独立站

一个面向海外开发者/硬件爱好者的**个人品牌独立站**，基于 **Astro + Starlight**，纯静态部署到
**Cloudflare Pages**。首页、产品页、文档、小工具一应俱全，收款走 PayPal 链接，物流走邮政小包手动履约。

> 核心原则：**静态站做展示/文档/小工具 + PayPal 收款验证 + 邮政小包手动发货**，把库存、购物车、物流系统留到需求被验证之后。

---

## 技术栈

| 层 | 选型 |
|---|---|
| 框架 | Astro 7 + Starlight 0.43 |
| 样式 | 自写 CSS（工程/终端风：深色底 + 等宽字体 + 青绿信号色） |
| 字体 | @fontsource 自托管 Inter / JetBrains Mono（不依赖 Google Fonts） |
| SEO | @astrojs/sitemap + robots.txt |
| 部署 | Cloudflare Pages（静态，`dist` 输出） |
| 收款 | PayPal 付款链接（无后端集成） |

## 本地开发

要求 Node.js **偶数版 ≥ 22.12**（建议 22.23.4+ 或 24.x）。

```bash
cd site
npm install
npm run dev        # 本地开发 http://localhost:4321
npm run build      # 产出到 dist/
npm run preview    # 预览构建产物
```

## 目录结构

```
site/
├── astro.config.mjs          # 站点 + Starlight 配置（侧边栏/主题/sitemap）
├── src/
│   ├── site.config.ts        # ★ 品牌、域名、PayPal/社交链接（改这里）
│   ├── data/products.ts      # ★ 产品目录（改这里换成你的硬件）
│   ├── layouts/Base.astro    # 营销页外壳（head/meta/Header/Footer）
│   ├── components/           # Header/Footer/Board(PCB 占位图)/ProductCard
│   ├── styles/global.css     # 全局主题（营销页）
│   ├── styles/starlight.css  # Starlight 深色主题覆盖（文档页）
│   ├── pages/
│   │   ├── index.astro       # 首页（落地页）
│   │   ├── products/         # 产品列表 + 详情（数据驱动）
│   │   └── tools/            # 电阻色环 / 分压 / LED 限流 三个小工具
│   └── content/docs/docs/    # ★ Starlight 文档（挂在 /docs/）
└── public/                   # favicon（SVG）· 文档区 Logo 在 src/assets/logo.svg
```

> 文档挂在 `/docs/` 的说明：Starlight 没有原生子路径选项，官方做法是把文档内容放进
> `src/content/docs/docs/` 子目录，从而让所有文档路由前缀为 `/docs/`；首页则用
> `src/pages/index.astro`（不带 Starlight 外壳）。

## 上线前必改（占位内容清单）

1. **`src/site.config.ts`** — 品牌名、`url`（真实域名）、`paypal`（你的 PayPal.me/付款链接）、
   `github`、`twitter`、`email`、`location`。
2. **`src/data/products.ts`** — 把 3 个示例产品替换成你自己的硬件（规格/引脚/BOM/价格/状态）。
3. **`src/content/docs/docs/`** — 文档里的 `hello@tinybyte.labs` 邮箱、条款、合规说明按实际情况改。
4. **`src/assets/logo.svg`（文档区 Logo）与 `public/favicon.svg`（浏览器图标）** — 换成你的 Logo（保留 24×24 viewBox 即可）。
5. **`astro.config.mjs`** — `editLink.baseUrl`（如需要）与社交图标。

搜索全仓 `tinybyte` / `hello@tinybyte.labs` / `paypal.me/tinybytelabs` 即可快速定位所有占位点。

## 部署到 Cloudflare Pages

1. 把本目录 `git init` 并推送到 GitHub。
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**，选该仓库。
3. 构建配置：

| 项 | 值 |
|---|---|
| Framework preset | **Astro** |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | 偶数版（≥22.12，建议 22.23.4 或 24） |

4. 部署后在 **Custom domains** 里绑定你的域名。

Git push 后 Pages 会自动构建部署；每次 `main` 更新即触发。

## 阶段路线（对应方案文档）

- **阶段 0（当前）**：静态站 + 产品页 + 文档 + 2–3 个小工具 + PayPal 预售/定金链接，不备库存。
- **阶段 1**：跑通「下单 → 收款 → 发货 → 回款」首单。
- **阶段 2**：订单稳定后，再评估 Snipcart 等轻量购物车与运费模板。
- **阶段 3**：按量接入 3PL / 物流 API / 多 SKU / 库存。

## 明确不做

不买云服务器、不做代理到本地、零订单阶段不接 Snipcart、不为“像电商”先备货、不自建物流系统、第一版不堆复杂 3D。

## 许可

代码与文档为个人项目模板，可自由修改用于你自己的独立站。
