import type { Locale, Route, Spot } from "./types";

export type { Locale };

export interface UiStrings {
  brandTitle: string;
  brandSub: string;
  searchPlaceholder: string;
  searchAria: string;
  clearSearch: string;
  about: string;
  langToggleLabel: string;
  langToggleAria: string;
  siteTitle: string;
  spotTitle: (name: string) => string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroDesc: (spots: number, routes: number) => string;
  themeRoutes: string;
  endRoute: string;
  routeDisclaimer: string;
  spotsAndStories: (n: number) => string;
  searchResults: (n: number) => string;
  noResults: (query: string) => string;
  footer1: string;
  footer2: string;
  back: string;
  locate: string;
  alsoKnownAs: (aliases: string) => string;
  visitTip: string;
  poemKicker: string;
  relatedPeople: string;
  tags: string;
  sourcesHeading: string;
  contributeA: string;
  contributeB: string;
  mapCredit: string;
  mapHintDesktop: string;
  mapHintMobile: string;
  zoomIn: string;
  zoomOut: string;
  resetView: string;
  seasonLabel: string;
  seasons: Record<"spring" | "summer" | "autumn" | "winter", string>;
  pauseMotion: string;
  resumeMotion: string;
  mapAria: string;
  mapControlsAria: string;
  markerAria: (name: string, type: string) => string;
  aboutTitle: string;
  aboutIntro: string;
  aboutMapHeading: string;
  aboutMapBody: string;
  aboutContributeHeading: string;
  aboutLi1a: string;
  aboutLi1b: string;
  aboutLi2a: string;
  aboutLi2b: string;
  aboutLi3: string;
  aboutLicenseHeading: string;
  aboutLicenseBody: string;
  aboutFoot: string;
}

const zh: UiStrings = {
  brandTitle: "开放西湖",
  brandSub: "OPEN WEST LAKE",
  searchPlaceholder: "搜索景点、人物、诗句…",
  searchAria: "搜索景点、人物、诗句",
  clearSearch: "清空搜索",
  about: "关于",
  langToggleLabel: "EN",
  langToggleAria: "Switch to English",
  siteTitle: "开放西湖 · Open West Lake",
  spotTitle: (name) => `${name} · 开放西湖`,
  metaDescription:
    "开放西湖 — 一张 AI 生成的漫画风示意图，带你逛遍西湖十景与千年故事。开源、可协作的西湖导览 wiki。",
  heroKicker: "杭州 · 西湖漫游指南",
  heroTitle: "湖山有故事",
  heroDesc: (spots, routes) => `${spots} 处景点　/　${routes} 条主题路线`,
  themeRoutes: "主题路线",
  endRoute: "结束路线",
  routeDisclaimer: "地图直线仅示意景点顺序，不是实际道路；请以现场路况、船班和开放情况为准。",
  spotsAndStories: (n) => `景点与故事（${n}）`,
  searchResults: (n) => `搜索结果（${n}）`,
  noResults: (q) => `没有找到「${q}」相关内容，换个关键词试试。`,
  footer1: "开放西湖 v0.1 · 开源协作项目",
  footer2: "代码 MIT · 内容与地图 CC BY-SA 4.0",
  back: "← 返回导览",
  locate: "◎ 地图定位",
  alsoKnownAs: (aliases) => `又称：${aliases}`,
  visitTip: "游览小笺",
  poemKicker: "诗 词",
  relatedPeople: "相关人物",
  tags: "标签",
  sourcesHeading: "资料来源与延伸阅读",
  contributeA: "发现错误或想补充故事？欢迎在 GitHub 上编辑",
  contributeB: "并提交 PR。",
  mapCredit: "AI 生成示意图 · CC BY-SA 4.0",
  mapHintDesktop: "滚轮缩放 · 拖拽平移 · 点击标记查看故事",
  mapHintMobile: "点击圆点查看景点 · 双指缩放地图",
  zoomIn: "放大",
  zoomOut: "缩小",
  resetView: "重置视图",
  seasonLabel: "西湖四季",
  seasons: { spring: "春", summer: "夏", autumn: "秋", winter: "冬" },
  pauseMotion: "暂停地图动画",
  resumeMotion: "播放地图动画",
  mapAria: "西湖导览示意图",
  mapControlsAria: "地图控制",
  markerAria: (name, type) => `${name}（${type}）`,
  aboutTitle: "关于开放西湖",
  aboutIntro:
    "「开放西湖」是一个开源的西湖导览与 wiki。我们希望用一张温暖的 AI 生成漫画风地图，把西湖的景点、历史、诗词与传说连成一张可以自由探索的知识网络。",
  aboutMapHeading: "地图说明",
  aboutMapBody:
    "地图为 AI 生成的漫画风示意图，不按真实地理比例绘制；景点位置使用地图像素坐标，方便标注与展示，不能用于实际导航。",
  aboutContributeHeading: "如何贡献",
  aboutLi1a: "新增或修订景点：编辑 ",
  aboutLi1b: "（坐标需为 1200×900 画布内的像素值），提交 Pull Request。",
  aboutLi2a: "新增路线：编辑 ",
  aboutLi2b: "。",
  aboutLi3: "构建时脚本会校验字段与路线引用，CI 会自动构建并部署到 GitHub Pages。",
  aboutLicenseHeading: "许可与免责",
  aboutLicenseBody:
    "代码以 MIT 许可发布，文字内容与 AI 生成地图以 CC BY-SA 4.0 发布。内容整理自公开资料，仅供参考；如发现史实或引文错误，欢迎指出并修订。",
  aboutFoot: "开放西湖 · Open West Lake",
};

const en: UiStrings = {
  brandTitle: "Open West Lake",
  brandSub: "HANGZHOU · ZHEJIANG",
  searchPlaceholder: "Search places, people, poems…",
  searchAria: "Search places, people and poems",
  clearSearch: "Clear search",
  about: "About",
  langToggleLabel: "中文",
  langToggleAria: "切换到中文",
  siteTitle: "Open West Lake · Hangzhou",
  spotTitle: (name) => `${name} · Open West Lake`,
  metaDescription:
    "Open West Lake — an AI-generated illustrated guide to the Ten Scenes of West Lake and a thousand years of stories. An open, collaborative wiki.",
  heroKicker: "HANGZHOU · WEST LAKE GUIDE",
  heroTitle: "A Lake Full of Stories",
  heroDesc: (spots, routes) => `${spots} places · ${routes} themed routes`,
  themeRoutes: "Themed Routes",
  endRoute: "End route",
  routeDisclaimer: "Lines show stop order, not actual paths. Check local conditions, boat services and opening times.",
  spotsAndStories: (n) => `Places & Stories (${n})`,
  searchResults: (n) => `Search Results (${n})`,
  noResults: (q) => `Nothing found for “${q}”. Try another keyword.`,
  footer1: "Open West Lake v0.1 · Open-source collaborative project",
  footer2: "Code MIT · Content & map CC BY-SA 4.0",
  back: "← Back to guide",
  locate: "◎ Locate on map",
  alsoKnownAs: (aliases) => `Also known as: ${aliases}`,
  visitTip: "Visiting Tip",
  poemKicker: "POEM",
  relatedPeople: "People",
  tags: "Tags",
  sourcesHeading: "Sources & Further Reading",
  contributeA: "Found an error or want to add a story? Edit ",
  contributeB: " on GitHub and open a pull request.",
  mapCredit: "AI-generated illustration · CC BY-SA 4.0",
  mapHintDesktop: "Scroll to zoom · Drag to pan · Click a marker for its story",
  mapHintMobile: "Tap a dot to explore · Pinch to zoom",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  resetView: "Reset view",
  seasonLabel: "Seasons at West Lake",
  seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
  pauseMotion: "Pause map animations",
  resumeMotion: "Resume map animations",
  mapAria: "Guide map of West Lake",
  mapControlsAria: "Map controls",
  markerAria: (name, type) => `${name} (${type})`,
  aboutTitle: "About Open West Lake",
  aboutIntro:
    "Open West Lake is an open-source guide and wiki. Explore the AI-generated illustrated map to discover the history, poetry and legends behind the places around West Lake.",
  aboutMapHeading: "About the Map",
  aboutMapBody:
    "This AI-generated schematic map is not to scale. Markers use pixel coordinates rather than geographic coordinates. Use it to explore the lake’s stories, not for navigation.",
  aboutContributeHeading: "How to Contribute",
  aboutLi1a: "Add or edit a place: edit ",
  aboutLi1b: " (coordinates are pixels on the 1200×900 canvas) and open a pull request.",
  aboutLi2a: "Add or edit a route: edit ",
  aboutLi2b: ".",
  aboutLi3:
    "The build script validates fields and route references; CI builds and deploys to GitHub Pages automatically.",
  aboutLicenseHeading: "License & Disclaimer",
  aboutLicenseBody:
    "Code is released under MIT; text content and the AI-generated map are released under CC BY-SA 4.0. Content is compiled from public sources for reference only. If you spot a factual or citation error, please point it out and help revise it.",
  aboutFoot: "Open West Lake",
};

const STRINGS: Record<Locale, UiStrings> = { zh, en };

export function getStrings(locale: Locale): UiStrings {
  return STRINGS[locale];
}

const TYPE_LABELS_EN: Record<string, string> = {
  桥堤: "Causeway",
  园林: "Garden",
  古迹: "Historic Site",
  寺观: "Temple",
  山水: "Landscape",
};

const REGION_LABELS_EN: Record<string, string> = {
  北山: "North Hills",
  南山: "South Hills",
  湖西: "West Shore",
  湖东: "East Shore",
  湖中: "Mid-Lake",
  城南: "Southern Hangzhou",
};

export function typeLabel(spot: Spot, locale: Locale): string {
  if (locale === "zh") return spot.type;
  if (spot.id === "duanqiao" || spot.id === "xiling-qiao") return "Bridge";
  if (spot.id === "leifeng") return "Pagoda";
  return TYPE_LABELS_EN[spot.type] ?? spot.type;
}

export function regionLabel(region: string, locale: Locale): string {
  return locale === "en" ? REGION_LABELS_EN[region] ?? region : region;
}

export function localizeSpot(spot: Spot, locale: Locale): Spot {
  if (locale === "zh" || !spot.en) return spot;
  const t = spot.en;
  return {
    ...spot,
    name: t.name,
    label: t.label,
    aliases: t.aliases ?? spot.aliases,
    summary: t.summary,
    story: t.story,
    tip: t.tip ?? spot.tip,
    poem: t.poem ?? spot.poem,
    people: t.people ?? spot.people,
    tags: t.tags ?? spot.tags,
    sources: t.sources ?? spot.sources,
  };
}

export function localizeRoute(route: Route, locale: Locale): Route {
  if (locale === "zh" || !route.en) return route;
  return { ...route, name: route.en.name, description: route.en.description };
}

export function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem("open-west-lake-language-choice");
    if (stored === "zh" || stored === "en") return stored;
  } catch {
    /* ignore */
  }
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function persistLocale(locale: Locale): void {
  try {
    localStorage.setItem("open-west-lake-language-choice", locale);
  } catch {
    /* ignore */
  }
}
