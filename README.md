<p align="center">
  <img src="public/favicon.png" alt="开放西湖 Open West Lake" width="160" />
</p>

# 开放西湖 · Open West Lake

> 一张手绘漫画地图，带你逛遍西湖十景与千年故事。开源、可协作的西湖导览与 wiki。

「开放西湖」是一个纯静态的开源导览网站：以一张手绘风格的西湖示意图为底，在地图上标记景点、历史故事、人物与诗词，所有内容都存放在仓库的文本文件里，任何人都可以通过 Pull Request 一起修订和补充。

## 特性

- **手绘漫画地图**：1200×900 的 SVG 手绘示意图，支持滚轮/双指缩放、拖拽平移、重置视图
- **中英文切换**：顶部按钮一键切换中文/English，界面、地图标注、景点与路线内容全部双语，选择会保存在本地
- **像素坐标标注**：景点位置直接使用地图像素坐标，新增景点只需在 YAML 里填两个数字
- **景点 wiki**：每个景点包含简介、历史故事、相关诗词、人物、标签与资料来源
- **主题路线**：内置「西湖十景环湖」「诗词之路」「传说与忠魂」等路线，地图上连线并编号
- **全文搜索**：按景点名、别名、人物、诗句、故事内容搜索
- **深链接**：`#/spot/<id>` 可直接分享到某个景点
- **纯静态、无后端**：Vite + React + TypeScript，构建时校验数据，GitHub Actions 自动部署到 GitHub Pages
- **响应式**：桌面端「地图 + 侧栏」，移动端「地图 + 下方内容区」，支持触屏双指缩放

## 本地开发

需要 Node.js 18+。

```bash
npm install
npm run dev      # 启动开发服务器
npm run build    # 校验数据 + 类型检查 + 构建到 dist/
npm run preview  # 预览构建结果
```

`npm run dev` / `npm run build` 会先运行 `scripts/build-data.mjs`，把 `data/spots/*.yaml` 和 `data/routes.yaml` 编译成 `src/generated/data.json`，并校验字段、路线引用与 `en` 翻译块。

界面语言按「本地保存的选择 → 浏览器语言」自动决定，并可在页面右上角随时切换。

## 目录结构

```
data/
  spots/            每个景点一个 YAML 文件
  routes.yaml       主题路线
scripts/
  build-data.mjs    YAML → JSON，并做基础校验
src/
  components/
    WestLakeMap.tsx 手绘 SVG 地图、缩放平移、标记点
    DetailPanel.tsx 景点详情面板
  App.tsx           页面布局、搜索、路线、hash 路由
  styles.css        宣纸底 + 黛青/朱红的视觉样式
.github/workflows/
  deploy-pages.yml  推送到 main 后自动部署 GitHub Pages
```

## 添加或修订一个景点

在 `data/spots/` 下新建 `<id>.yaml`（例如 `duanqiao.yaml`），参考现有文件填写：

```yaml
id: duanqiao            # 唯一 id，也是 URL 中的标识
name: 断桥残雪
aliases: [断桥]
type: 桥堤               # 桥堤 / 园林 / 古迹 / 寺观 / 山水（可扩展）
region: 北山
x: 840                  # 地图像素坐标，画布 1200 × 900
y: 231
order: 1
summary: 一句话简介
story: |
  第一段故事……

  第二段故事……
poem:                   # 可选
  title: 断桥残雪
  author: 王洧（宋）
  lines:
    - 望湖亭外半青山，跨水修梁影亦寒。
people: [许仙, 白娘子]   # 可选
tags: [西湖十景, 传说]    # 可选
sources:                # 建议填写，方便核对
  - title: 维基百科 · 西湖十景
    url: https://zh.wikipedia.org/wiki/西湖十景
en:                     # 英文翻译（可选，建议补充）
  name: Lingering Snow at Broken Bridge
  label: Broken Bridge    # 可选：地图上显示的短名称
  aliases: [Broken Bridge]
  summary: One-line summary in English
  story: |
    English story paragraphs...
  tip: Optional visitor tip in English
  people: [Xu Xian, Lady White Snake]
  tags: [Ten Scenes, Legend]
```

> 坐标原点在左上角，x 向右、y 向下；当前地图只绘出了西湖核心环湖区域，新增景点前可以先本地 `npm run dev` 在控制台里调试坐标。

主题路线在 `data/routes.yaml` 中维护：

```yaml
routes:
  - id: shijin
    name: 西湖十景环湖
    description: 路线简介
    spots: [duanqiao, pinghu, su-di]
```

提交 PR 前请先运行 `npm run build`，确认数据校验和构建通过。更详细的约定见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 部署到 GitHub Pages

1. 在 GitHub 创建公开仓库 `open-west-lake`，把本仓库推送到 `main` 分支。
2. 打开仓库 **Settings → Pages**，把 **Build and deployment → Source** 设为 **GitHub Actions**。
3. 推送后 `.github/workflows/deploy-pages.yml` 会自动构建并发布，地址通常为 `https://<你的用户名>.github.io/open-west-lake/`。
4. 如果绑定自定义域名，在 Pages 设置里填写域名即可；Vite 使用相对路径（`base: "./"`），无需改配置。

## 许可

- 代码：[MIT](./LICENSE)
- 文字内容与手绘地图：[CC BY-SA 4.0](./LICENSE-CONTENT)
- 标题字体：字制区喜脉体 / FontQu Smile（免费可商用，已按本站用字子集化，见 `src/assets/fonts/README.md`）

地图为手绘示意图，不按真实地理比例绘制，仅用于导览与展示，不能用于实际导航。文字内容整理自公开资料（主要参考维基百科等），仅供参考；如发现错误欢迎提交 Issue / PR 修订。

---

## English

**Open West Lake** is an open-source, static West Lake (Hangzhou) guide & wiki built around a hand-drawn schematic SVG map. Spot data, stories, poems and routes live as YAML files in this repository; contributors add or fix content via pull requests. Built with Vite + React + TypeScript and deployed automatically to GitHub Pages via GitHub Actions.

```bash
npm install && npm run dev
```

- Add a spot: create `data/spots/<id>.yaml` with pixel coordinates (`x`, `y`) on the 1200×900 map canvas.
- Add a route: edit `data/routes.yaml`.
- Build: `npm run build` (validates data, type-checks, bundles).

Code is MIT-licensed; content and map are CC BY-SA 4.0. The map is schematic and not to geographic scale.
