<p align="center">
  <img src="public/favicon.png" alt="开放西湖 · Open West Lake" width="160" />
</p>

# 开放西湖 · Open West Lake

> 沿着湖岸和长堤慢慢走，看看桥、寺院、园林与山丘留下的故事。

> Walk the lake’s edges and causeways. Find the stories held by its bridges, temples, gardens and hills.

「开放西湖」是一份开源的杭州西湖导览与 wiki。手绘地图标出湖边景点；每个点都可以通往一段历史、一首诗，或一个流传已久的故事。景点和路线资料以 YAML 保存，任何人都可以修订、补充，再通过 pull request 与大家分享。

**Open West Lake** is an open-source guide and wiki to West Lake in Hangzhou. A hand-drawn map marks places around the water, each with a history, a poem or a story passed down over time. Spot and route data live in YAML files; anyone can correct them or add new material through a pull request.

## 特性 · Features

| 中文 | English |
| --- | --- |
| **手绘地图**：1200 × 900 SVG 示意图，支持缩放、拖拽和平移。 | **Illustrated map:** a 1200 × 900 SVG schematic; zoom, drag and pan to explore. |
| **中英文切换**：界面、地图标注、景点和路线可切换语言，选择会保存在本地。 | **Chinese and English:** switch the interface, map labels, places and routes; your choice is saved on this device. |
| **景点故事**：查看简介、历史、诗词、相关人物、标签与资料来源。 | **Place guides:** read summaries, history, poetry, related people, tags and sources. |
| **主题路线**：沿着景点顺序漫游，路线在地图上连线并编号。 | **Walking routes:** follow a themed sequence, shown with a numbered line on the map. |
| **全文搜索**：按名称、别名、人物、诗句或故事查找景点。 | **Search:** find places by name, alias, person, poem or story. |
| **可分享的链接**：`#/spot/<id>` 可直接打开一个景点。 | **Shareable links:** `#/spot/<id>` opens a place directly. |
| **静态、无后端**：Vite、React 与 TypeScript 构建，由 GitHub Actions 部署到 GitHub Pages。 | **Static, no backend:** built with Vite, React and TypeScript; GitHub Actions deploys it to GitHub Pages. |
| **适配手机与桌面**：小屏上地图在上、内容在下；支持触屏操作。 | **Desktop and mobile:** the map sits above the guide on small screens, with touch controls. |

## 本地开发 · Local development

需要 Node.js 18 或更高版本。

Requires Node.js 18 or later.

```bash
npm install
npm run dev      # 启动开发服务器 / Start the development server
npm run build    # 校验数据、类型检查并构建 / Validate data, type-check and build
npm run preview  # 预览生产构建 / Preview the production build
```

开发和构建前，`scripts/build-data.mjs` 会将 `data/spots/*.yaml` 与 `data/routes.yaml` 编译为 `src/generated/data.json`，并检查必填字段、地图坐标、路线引用和英文翻译块。

Before development and production builds, `scripts/build-data.mjs` compiles `data/spots/*.yaml` and `data/routes.yaml` into `src/generated/data.json`. It checks required fields, map coordinates, route references and English translation blocks.

首次打开时，界面语言根据浏览器设置选择；之后优先使用你上次保存的选择。可随时在页面右上角切换。

On your first visit, the interface follows your browser language. After that, it uses your saved choice. Switch languages at any time from the top-right corner.

## 目录结构 · Project structure

```
data/
  spots/              每个景点一个 YAML 文件 / One YAML file per place
  routes.yaml         主题路线 / Themed routes
scripts/
  build-data.mjs      编译数据并校验 / Compile and validate data
src/
  components/
    WestLakeMap.tsx   SVG 地图与交互 / SVG map and controls
    DetailPanel.tsx   景点详情 / Place details
  App.tsx             布局、搜索、路线与链接 / Layout, search, routes and links
  styles.css          页面样式 / Page styles
.github/workflows/
  deploy-pages.yml    GitHub Pages 自动部署 / GitHub Pages deployment
```

## 添加或修订景点 · Add or edit a place

在 `data/spots/` 下新建 `<id>.yaml`，也可以从现有文件复制一个作为起点。下面以断桥为例：

Create `data/spots/<id>.yaml`, or copy an existing file to get started. This example uses Broken Bridge:

```yaml
id: duanqiao            # 唯一 ID，也是链接中的标识 / Unique ID, also used in links
name: 断桥残雪
aliases: [断桥]
type: 桥堤               # 桥堤 / 园林 / 古迹 / 寺观 / 山水 — Causeway / Garden / Historic site / Temple / Landscape
region: 北山
x: 840                  # 地图画布像素坐标 / Pixel coordinates on the map
y: 231
order: 1                 # 可选：列表顺序 / Optional: list order
summary: 一句话简介
story: |
  第一段故事……

  第二段故事……
poem:                   # 可选 / Optional
  title: 断桥残雪
  author: 王洧（宋）
  lines:
    - 望湖亭外半青山，跨水修梁影亦寒。
people: [许仙, 白娘子]   # 可选 / Optional
tags: [西湖十景, 传说]   # 可选 / Optional
sources:                # 建议填写，方便核对 / Add sources to help readers verify details
  - title: 维基百科 · 西湖十景
    url: https://zh.wikipedia.org/wiki/西湖十景
en:                     # 英文内容 / English text
  name: Lingering Snow at Broken Bridge
  label: Broken Bridge    # 可选：地图短标签 / Optional: short map label
  aliases: [Broken Bridge]
  summary: A short description in English.
  story: |
    A story in English...
  tip: A visitor tip in English.
  people: [Xu Xian, Lady White Snake]
  tags: [Ten Scenes, Legend]
```

坐标原点在画布左上角，`x` 向右、`y` 向下。地图不按真实地理比例绘制，只标出西湖及周边的示意位置，不能用于实际导航。

The coordinate origin is the canvas’s top-left corner: `x` increases to the right and `y` downward. The map is schematic, not to scale, and its markers are not for navigation.

路线写在 `data/routes.yaml`。每条路线列出已有景点的 ID；英文名称和简介放在 `en` 块中：

Routes live in `data/routes.yaml`. List existing place IDs in `spots`; add an English name and description in the `en` block:

```yaml
routes:
  - id: baidi
    name: 白堤孤山
    description: 从断桥沿白堤向西南走，经平湖秋月与孤山。
    en:
      name: Bai Causeway and Solitary Hill
      description: Walk southwest from Broken Bridge along Bai Causeway, past Autumn Moon and Solitary Hill.
    spots: [duanqiao, bai-di, pinghu, gushan]
```

提交 pull request 前运行 `npm run build`。贡献规范见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

Run `npm run build` before opening a pull request. See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## 部署到 GitHub Pages · Deploy to GitHub Pages

1. 将仓库推送到 GitHub 的 `main` 分支。
2. 在仓库 **Settings → Pages** 中，将 **Build and deployment → Source** 设为 **GitHub Actions**。
3. 推送后，`.github/workflows/deploy-pages.yml` 会自动构建并部署。默认地址格式为 `https://<用户名>.github.io/open-west-lake/`。
4. 使用自定义域名时，在 Pages 设置中填写域名。Vite 使用相对路径，无需修改配置。

1. Push the repository to the `main` branch on GitHub.
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. A push triggers `.github/workflows/deploy-pages.yml` to build and deploy the site. The default URL format is `https://<username>.github.io/open-west-lake/`.
4. To use a custom domain, enter it in Pages settings. Vite uses relative paths, so no configuration change is needed.

## 许可与说明 · License and notes

- 代码 · Code: [MIT](./LICENSE)
- 文字内容与手绘地图 · Text and illustrated map: [CC BY-SA 4.0](./LICENSE-CONTENT)
- 标题字体 · Heading font: 字制区喜脉体 / FontQu Smile. See `src/assets/fonts/README.md` for details.

地图为手绘示意图，不按真实地理比例绘制，不能用于实际导航。文字内容整理自公开资料，仅供参考；欢迎通过 Issue 或 pull request 指出错误并附上资料来源。

The illustrated map is not to scale and is not for navigation. Text is compiled from public sources for reference. If you spot an error, open an issue or pull request and include a source where possible.
