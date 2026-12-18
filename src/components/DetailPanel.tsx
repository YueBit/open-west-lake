import type { Locale, Spot } from "../types";
import { typeColor } from "../constants";
import { getStrings, regionLabel, typeLabel } from "../i18n";

interface Props {
  spot: Spot;
  locale: Locale;
  onBack: () => void;
  onLocate: () => void;
}

export default function DetailPanel({ spot, locale, onBack, onLocate }: Props) {
  const t = getStrings(locale);
  const paragraphs = spot.story.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <article className="detail">
      <button type="button" className="back-btn" onClick={onBack}>
        {t.back}
      </button>

      <div className="detail-meta">
        <span className="type-badge" style={{ background: typeColor(spot.type) }}>
          {typeLabel(spot, locale)}
        </span>
        <span className="region-tag">{regionLabel(spot.region, locale)}</span>
        <button type="button" className="locate-btn" onClick={onLocate}>
          {t.locate}
        </button>
      </div>

      <h2 className="detail-title">{spot.name}</h2>
      {spot.aliases && spot.aliases.length > 0 && (
        <p className="detail-aliases">{t.alsoKnownAs(spot.aliases.join(" · "))}</p>
      )}

      {spot.image && (
        <figure className="detail-figure">
          <img src={spot.image.src} alt={spot.name} width={800} height={533} loading="lazy" decoding="async" />
          <figcaption>
            {t.photoCredit}
            <a href={spot.image.sourceUrl} target="_blank" rel="noreferrer">
              {spot.image.artist}
            </a>
            {spot.image.source ? ` · ${spot.image.source}` : ""} ·{" "}
            <a href={spot.image.licenseUrl} target="_blank" rel="noreferrer">
              {spot.image.license}
            </a>
          </figcaption>
        </figure>
      )}

      <p className="detail-lead">{spot.summary}</p>
      {spot.tip && (
        <section className="visit-tip">
          <h3 className="section-label">{t.visitTip}</h3>
          {spot.tip}
        </section>
      )}

      <section className="detail-section">
        {paragraphs.map((p, i) => (
          <p key={i} className="story-p">
            {p}
          </p>
        ))}
      </section>

      {spot.poem && (
        <blockquote className="poem-card">
          <div className="poem-kicker">{t.poemKicker}</div>
          <div className="poem-lines">
            {spot.poem.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <footer className="poem-author">
            {spot.poem.title} · {spot.poem.author}
          </footer>
        </blockquote>
      )}

      {spot.people && spot.people.length > 0 && (
        <section className="detail-section">
          <h3 className="section-label">{t.relatedPeople}</h3>
          <div className="chips">
            {spot.people.map((p) => (
              <span key={p} className="chip chip-person">
                {p}
              </span>
            ))}
          </div>
        </section>
      )}

      {spot.tags && spot.tags.length > 0 && (
        <section className="detail-section">
          <h3 className="section-label">{t.tags}</h3>
          <div className="chips">
            {spot.tags.map((tag) => (
              <span key={tag} className="chip">
                #{tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {spot.sources && spot.sources.length > 0 && (
        <section className="detail-section">
          <h3 className="section-label">{t.sourcesHeading}</h3>
          <ul className="sources">
            {spot.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.title} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="contribute-note">
        {t.contributeA}
        <code>data/spots/{spot.id}.yaml</code>
        {t.contributeB}
      </p>
    </article>
  );
}
