export type Locale = "zh" | "en";

export interface Poem {
  title: string;
  author: string;
  lines: string[];
}

export interface Source {
  title: string;
  url: string;
}

export interface SpotImage {
  src: string;
  artist: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  source?: string;
}

export interface SpotText {
  name: string;
  /** Short label used on the map when the full name would be too long. */
  label?: string;
  aliases?: string[];
  summary: string;
  story: string;
  tip?: string;
  poem?: Poem;
  people?: string[];
  tags?: string[];
  sources?: Source[];
}

export interface Spot extends SpotText {
  id: string;
  type: string;
  region: string;
  x: number;
  y: number;
  order?: number;
  image?: SpotImage;
  en?: SpotText;
}

export interface RouteText {
  name: string;
  description: string;
}

export interface Route extends RouteText {
  id: string;
  spots: string[];
  en?: RouteText;
}

export interface SiteData {
  spots: Spot[];
  routes: Route[];
}
