import { useEffect, useMemo, useRef, useState } from "react";
import rawData from "./generated/data.json";
import type { Locale, Route, SiteData, Spot } from "./types";
import { typeColor } from "./constants";
import {
  detectLocale,
  getStrings,
  localizeRoute,
  localizeSpot,
  persistLocale,
  regionLabel,
  typeLabel,
} from "./i18n";
import WestLakeMap from "./components/WestLakeMap";
import DetailPanel from "./components/DetailPanel";
import appIcon from "./assets/open-west-lake-icon.png";

const data: SiteData = rawData;
const rawSpots: Spot[] = [...data.spots].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
const rawRoutes: Route[] = data.routes;
const rawSpotById = new Map(rawSpots.map((s) => [s.id, s]));

function parseHash(): string | null {
  const m = window.location.hash.match(/^#\/spot\/([^/?]+)/);
  if (!m) return null;
  try {
    const id = decodeURIComponent(m[1]);
    return rawSpotById.has(id) ? id : null;
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
    console.warn("Invalid place link:", error.message);
    return null;
  }
}

function haystack(spot: Spot): string {
  const parts: (string | undefined)[] = [
    spot.name,
    spot.label,
    ...(spot.aliases ?? []),
    spot.type,
    spot.region,
    spot.summary,
    spot.story,
    spot.tip,
    ...(spot.tags ?? []),
    ...(spot.people ?? []),
    spot.poem ? `${spot.poem.title} ${spot.poem.author} ${spot.poem.lines.join(" ")}` : "",
    typeLabel(spot, "en"),
    regionLabel(spot.region, "en"),
  ];
  const en = spot.en;
  if (en) {
    parts.push(
      en.name,
      en.label,
      ...(en.aliases ?? []),
      en.summary,
      en.story,
      en.tip,
      ...(en.tags ?? []),
      ...(en.people ?? []),
      en.poem ? `${en.poem.title} ${en.poem.author} ${en.poem.lines.join(" ")}` : "",
    );
  }
  return parts.filter(Boolean).join(" ").toLowerCase();
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => detectLocale());
  const t = useMemo(() => getStrings(locale), [locale]);
  const spots = useMemo(() => rawSpots.map((s) => localizeSpot(s, locale)), [locale]);
  const spotById = useMemo(() => new Map(spots.map((s) => [s.id, s])), [spots]);
  const routes = useMemo(() => rawRoutes.map((r) => localizeRoute(r, locale)), [locale]);

  const [selectedId, setSelectedId] = useState<string | null>(() => parseHash());
  const [activeRouteId, setActiveRouteId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const aboutRef = useRef<HTMLDialogElement>(null);
  const [focus, setFocus] = useState<{ x: number; y: number; seq: number } | null>(null);
  const seqRef = useRef(0);

  const selectedSpot = selectedId ? spotById.get(selectedId) ?? null : null;
  const activeRoute = activeRouteId ? routes.find((r) => r.id === activeRouteId) ?? null : null;

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.metaDescription);
  }, [locale, t]);

  useEffect(() => {
    const onHash = () => setSelectedId(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Center the map on the selected spot (on initial hash load and every selection change).
  useEffect(() => {
    document.querySelector(".sidebar")?.scrollTo({ top: 0, behavior: "instant" });
    if (!selectedId) {
      setFocus(null);
      return;
    }
    const spot = rawSpotById.get(selectedId);
    if (!spot) return;
    seqRef.current += 1;
    setFocus({ x: spot.x, y: spot.y, seq: seqRef.current });
  }, [selectedId]);

  useEffect(() => {
    document.title = selectedSpot ? t.spotTitle(selectedSpot.name) : t.siteTitle;
  }, [selectedSpot, t]);

  const toggleLocale = () => {
    const next = locale === "zh" ? "en" : "zh";
    persistLocale(next);
    setLocale(next);
  };

  const selectSpot = (id: string) => {
    if (!rawSpotById.has(id)) return;
    const nextHash = `#/spot/${encodeURIComponent(id)}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setSelectedId(id);
    if (window.innerWidth <= 880) {
      window.setTimeout(() => {
        document.querySelector(".sidebar")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const backToHome = () => {
    history.pushState(null, "", window.location.pathname + window.location.search);
    setSelectedId(null);
  };

  const locateSelected = () => {
    if (!selectedSpot) return;
    document.querySelector(".map-pane")?.scrollIntoView({ block: "nearest" });
    seqRef.current += 1;
    setFocus({ x: selectedSpot.x, y: selectedSpot.y, seq: seqRef.current });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return spots;
    return spots.filter((s) => {
      const raw = rawSpotById.get(s.id) ?? s;
      return haystack(raw).includes(q);
    });
  }, [query, spots]);

  const routeSpots = useMemo(() => {
    if (!activeRoute) return [];
    return activeRoute.spots.map((id) => spotById.get(id)).filter((s): s is Spot => Boolean(s));
  }, [activeRoute, spotById]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <img className="brand-icon" src={appIcon} alt="" aria-hidden="true" />
          <div className="brand-text">
            <h1>{t.brandTitle}</h1>
            <span>{t.brandSub}</span>
          </div>
        </div>

        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
            </svg>
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              if (selectedSpot) backToHome();
              setQuery(e.target.value);
              document.querySelector(".sidebar")?.scrollTo({ top: 0 });
            }}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
          />
          {query && (
            <button type="button" className="clear-search" onClick={() => setQuery("")} aria-label={t.clearSearch}>
              ×
            </button>
          )}
        </div>

        <div className="topbar-actions">
          <button type="button" className="about-btn" onClick={() => aboutRef.current?.showModal()}>
            {t.about}
          </button>
          <button
            type="button"
            className="lang-btn"
            onClick={toggleLocale}
            aria-label={t.langToggleAria}
            title={t.langToggleAria}
          >
            {t.langToggleLabel}
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="map-pane" aria-label={t.mapAria}>
          <WestLakeMap
            spots={spots}
            locale={locale}
            selectedId={selectedId}
            activeRoute={activeRoute}
            onSelect={selectSpot}
            focus={focus}
          />
        </section>

        <aside className="sidebar">
          {selectedSpot ? (
            <DetailPanel spot={selectedSpot} locale={locale} onBack={backToHome} onLocate={locateSelected} />
          ) : (
            <div className="home">
              {!query.trim() && (
                <>
                  <div className="home-hero">
                    <p className="hero-kicker">{t.heroKicker}</p>
                    <h2>{t.heroTitle}</h2>
                    <p className="hero-desc">{t.heroDesc(spots.length, routes.length)}</p>
                    <svg viewBox="0 0 360 140" aria-hidden="true">
                      <circle cx="287" cy="41" r="22" fill="#f89c69" />
                      <path d="M86 114Q158 74 181 85Q209 49 240 71Q273 43 309 67Q341 30 366 41V140H86Z" fill="#a1c9b2" />
                      <path d="M41 140Q122 107 168 119Q215 76 245 98Q284 62 317 85Q345 57 366 62V140Z" fill="#55958a" />
                      <path d="M150 140Q209 116 231 121Q299 80 366 96V140Z" fill="#23625c" />
                      <path d="M312 60v-22m-10 60 5-42h10l5 42m-27-30 17-14 17 14zm-2 12 19-12 19 12zm-3 13 22-12 22 12Z" fill="#204f48" stroke="#204f48" strokeWidth="2" />
                      <path d="M204 42q6 0 8 5q2-7 9-8m5-10q4-1 7 4q1-5 7-6" fill="none" stroke="#38675e" strokeWidth="2" />
                    </svg>
                  </div>

                  <section className="route-section">
                    <h3 className="section-label">{t.themeRoutes}</h3>
                    <div className="route-chips">
                      {routes.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          className={`route-chip ${activeRouteId === r.id ? "active" : ""}`}
                          aria-pressed={activeRouteId === r.id}
                          onClick={() => setActiveRouteId(activeRouteId === r.id ? null : r.id)}
                        >
                          {r.name}
                        </button>
                      ))}
                    </div>
                    {activeRoute && (
                      <div className="route-card">
                        <div className="route-card-head">
                          <h4>{activeRoute.name}</h4>
                          <button type="button" className="link-btn" onClick={() => setActiveRouteId(null)}>
                            {t.endRoute}
                          </button>
                        </div>
                        <p>{activeRoute.description}</p>
                        <p>{t.routeDisclaimer}</p>
                        <ol className="route-stops">
                          {routeSpots.map((s, i) => (
                            <li key={s.id}>
                              <button type="button" onClick={() => selectSpot(s.id)}>
                                <span className="route-num">{i + 1}</span>
                                <span className="route-name">{s.name}</span>
                                <span className="route-region">{regionLabel(s.region, locale)}</span>
                              </button>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </section>
                </>
              )}

              <section className="list-section">
                <div className="list-head">
                  <h3 className="section-label">
                    {query.trim() ? t.searchResults(filtered.length) : t.spotsAndStories(spots.length)}
                  </h3>
                </div>
                {filtered.length === 0 ? (
                  <p className="empty-result">{t.noResults(query)}</p>
                ) : (
                  <ul className="spot-list">
                    {filtered.map((s) => (
                      <li key={s.id}>
                        <button type="button" className="spot-item" onClick={() => selectSpot(s.id)}>
                          <span className="spot-icon" style={{ color: typeColor(s.type) }} aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                              <path d={spotIcons[s.type] ?? spotIcons.山水} />
                            </svg>
                          </span>
                          <span className="spot-item-main">
                            <span className="spot-item-title">
                              {s.name}
                              <span className="spot-item-type">{typeLabel(s, locale)}</span>
                            </span>
                            <span className="spot-item-summary">{s.summary}</span>
                          </span>
                          <span className="spot-arrow" aria-hidden="true">›</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <footer className="home-footer">
                <span>{t.footer1}</span>
                <span>{t.footer2}</span>
              </footer>
            </div>
          )}
        </aside>
      </main>

      <dialog
        ref={aboutRef}
        className="modal-backdrop"
        aria-label={t.aboutTitle}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="modal">
          <button
            type="button"
            className="modal-close"
            onClick={() => aboutRef.current?.close()}
            aria-label={locale === "zh" ? "关闭" : "Close"}
          >
            ×
          </button>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutIntro}</p>
          <h3>{t.aboutMapHeading}</h3>
          <p>{t.aboutMapBody}</p>
          <h3>{t.aboutContributeHeading}</h3>
          <ul>
            <li>
              {t.aboutLi1a}
              <code>data/spots/&lt;id&gt;.yaml</code>
              {t.aboutLi1b}
            </li>
            <li>
              {t.aboutLi2a}
              <code>data/routes.yaml</code>
              {t.aboutLi2b}
            </li>
            <li>{t.aboutLi3}</li>
          </ul>
          <h3>{t.aboutLicenseHeading}</h3>
          <p>{t.aboutLicenseBody}</p>
          <p className="modal-foot">{t.aboutFoot}</p>
        </div>
      </dialog>
    </div>
  );
}

const spotIcons: Record<string, string> = {
  桥堤: "M2 12Q12 1 22 12M2 16Q12 5 22 16M5 6v6m7-9v7m7-4v6M2 20q3-3 6 0t6 0t6 0",
  园林: "M12 17Q3 15 12 3Q21 15 12 17ZM8 10 3 7Q2 17 12 17Q22 17 21 7L16 10M5 20h14",
  古迹: "M3 10Q10 9 12 3Q14 9 21 10L19 12H5ZM6 12v7m12-7v7m-8 0v-5h4v5M3 20h18",
  寺观: "M12 2v3M5 9l7-4 7 4H5ZM7 9v3l-4 3h18l-4-3V9M6 15v5m6-5v5m6-5v5M3 21h18",
  山水: "M2 17l7-12 7 12m-3-6 3-4 6 10M2 20h20M7 9l2 2 2-2M18 3h.5",
};
