<p align="center">
  <img src="public/favicon.png" alt="开放西湖 Open West Lake" width="160" />
</p>

# 开放西湖 · Open West Lake

**在线逛：** https://yuebit.github.io/open-west-lake/  
**Live site:** https://yuebit.github.io/open-west-lake/

## 中文

一张 AI 生成的漫画风地图，带你沿着湖岸和长堤，把西湖十景和它们背后的故事逛个遍。

「开放西湖」是个开源的小站。地图是 AI 画的示意图，别太较真比例，也别拿它导航；湖边那些小点，点开有故事、有诗词、有来来往往的人。所有景点和路线都写在仓库的 YAML 里，想补一段历史、改一个错字，不用碰代码。

**这里能做什么**

- 缩放、拖拽地图，点标记看故事
- 右上角切换中文 / English，地图和内容一起换
- 8 条主题路线，地图上会连线编号
- 搜景点、人物、诗句，都能找得到
- 每个景点都有固定链接，比如 `#/spot/duanqiao`，直接分享

**跑起来**

需要 Node.js 18 以上。

```bash
npm install
npm run dev      # 本地开发
npm run build    # 校验数据、类型检查并打包
npm run preview  # 看看打包后的样子
```

开发前会自动把 `data/spots/*.yaml` 和 `data/routes.yaml` 编译成 `src/generated/data.json`，顺手检查字段、坐标、路线引用和英文翻译有没有漏。

**添个景点**

在 `data/spots/` 下新建一个 `<id>.yaml`，或者复制个现成的改。最小可以只写这些：

```yaml
id: guozhuang
name: 郭庄
aliases: [汾阳别墅]
type: 园林
region: 湖西
x: 332            # 画布 1200×900 的像素坐标，左上角是原点
y: 352
summary: 杨公堤边的清代小园林。
story: |
  第一段故事……

  第二段故事……
en:               # 英文内容
  name: Guo Zhuang Garden
  summary: A Qing-era garden on Yanggong Causeway.
  story: |
    The story in English...
```

`sources`、`poem`、`tip`、`tags`、`people` 都是可选项，完整字段看 [CONTRIBUTING.md](./CONTRIBUTING.md)，或者翻一个附近的 YAML 抄作业。

想加路线就去 `data/routes.yaml` 里照着写，`spots` 填已有景点的 `id`。改完记得 `npm run build` 过一遍。

**上线**

推到 `main` 后，`.github/workflows/deploy-pages.yml` 会自动构建并发布到 GitHub Pages。仓库 **Settings → Pages** 里把 Source 选成 **GitHub Actions** 即可；绑自定义域名在 Pages 设置里填上就行，Vite 用的是相对路径，不用改配置。

**许可**

- 代码：[MIT](./LICENSE)
- 文字与 AI 生成地图：[CC BY-SA 4.0](./LICENSE-CONTENT)
- 标题字体：字制区喜脉体（FontQu Smile），见 `src/assets/fonts/README.md`

地图只是 AI 生成的示意图，不按真实比例，不能用于实际导航。内容整理自公开资料，发现问题欢迎开 Issue 或 PR，最好顺手带上出处。

## English

An AI-generated illustrated map to wander along West Lake's shores and causeways, and to meet the stories behind its ten scenes.

Open West Lake is a small open-source guide. The map is an AI-generated schematic — don't measure distances on it, and don't use it for navigation. Tap a dot by the water and you'll find a story, a poem, or someone who once passed this way. Places and routes live in YAML files; adding a story or fixing a typo doesn't require touching code.

**What's here**

- Zoom and drag the map, click a marker to read its story
- Switch between 中文 and English from the top-right corner
- 8 themed routes, drawn as numbered lines on the map
- Search places, people and poems
- Every place has a direct link, such as `#/spot/duanqiao`

**Run it**

```bash
npm install
npm run dev      # local dev server
npm run build    # validate data, type-check and bundle
npm run preview  # preview the production build
```

`data/spots/*.yaml` and `data/routes.yaml` are compiled into `src/generated/data.json` before dev/build, with checks for fields, coordinates, route references and English translations.

**Add a place**

Create `data/spots/<id>.yaml` or copy a neighbour. Full field docs are in [CONTRIBUTING.md](./CONTRIBUTING.md).

**Deploy**

Push to `main`, and make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. The workflow builds and publishes to GitHub Pages automatically.

**License**

- Code: [MIT](./LICENSE)
- Text and AI-generated map: [CC BY-SA 4.0](./LICENSE-CONTENT)
- Heading font: 字制区喜脉体 / FontQu Smile — see `src/assets/fonts/README.md`

The map is an AI-generated schematic, not to scale, and not for navigation. Content is compiled from public sources; if you spot an error, open an issue or PR with a source if you can.
