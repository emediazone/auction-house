import { Link, Navigate, useParams } from 'react-router-dom';
import { houseDisclaimer, lots } from '../data/lots';
import type { Lot } from '../types';

interface LotDetailPageProps {
  watchedLotIds: string[];
  onInquiry: (lot: Lot, action: 'condition-report' | 'register-interest') => void;
  onToggleWatch: (lotId: string) => void;
}

export function LotDetailPage({
  watchedLotIds,
  onInquiry,
  onToggleWatch,
}: LotDetailPageProps) {
  const { slug } = useParams();
  const lot = lots.find((entry) => entry.slug === slug);

  if (!lot) {
    return <Navigate replace to="/lots" />;
  }

  const watched = watchedLotIds.includes(lot.id);
  const primaryInquiryAction =
    lot.ctaLabel === 'Request Condition Report'
      ? 'condition-report'
      : 'register-interest';

  const secondaryAction =
    primaryInquiryAction === 'condition-report'
      ? 'register-interest'
      : 'condition-report';

  const secondaryLabel =
    secondaryAction === 'condition-report'
      ? 'Request Condition Report'
      : 'Register Interest';
  const dossierNotes = [
    { label: 'Sale Status', value: lot.status },
    { label: 'Historical Era', value: lot.era },
    { label: 'Hazard Class', value: `${lot.riskLevel} hazard` },
    { label: 'Storage Burden', value: lot.storageDifficulty },
  ];

  return (
    <section className="lot-detail">
      <div className="lot-detail__hero">
        <div className="lot-detail__main">
          <div className="lot-detail__copy">
            <Link className="back-link" to="/lots">
              Back to catalogue
            </Link>
            <p className="section-heading__eyebrow">Lot {lot.lotNumber}</p>
            <h1>{lot.title}</h1>
            <p className="lot-detail__subtitle">{lot.subtitle}</p>
            <p className="lot-detail__collection">{lot.collectionLine}</p>
            <p className="lot-detail__estimate">{lot.estimate}</p>

            <div className="lot-detail__badges">
              <span>{lot.status}</span>
              <span>{lot.category}</span>
              <span>{lot.era}</span>
              <span>{lot.riskLevel} hazard</span>
              <span>{lot.storageDifficulty} storage</span>
            </div>

            <p className="lot-detail__teaser">{lot.teaser}</p>

            <div className="lot-detail__actions">
              <button
                className="button button--primary"
                onClick={() => onInquiry(lot, primaryInquiryAction)}
                type="button"
              >
                {lot.ctaLabel}
              </button>
              <button
                className="button button--secondary"
                onClick={() => onInquiry(lot, secondaryAction)}
                type="button"
              >
                {secondaryLabel}
              </button>
              <button
                aria-pressed={watched}
                className={`watch-button${watched ? ' is-watched' : ''}`}
                onClick={() => onToggleWatch(lot.id)}
                type="button"
              >
                {watched ? 'Watching Lot' : 'Watch Lot'}
              </button>
            </div>
          </div>

          <div className={`lot-detail__media lot-detail__media--${lot.orientation}`}>
            <img src={lot.image} alt={lot.imageAlt} />
            <div className="lot-detail__plate">
              <p className="section-heading__eyebrow">Catalogue Plate</p>
              <h2>{lot.collectionLine}</h2>
              <a className="plate-link" href={lot.image}>Open full-size artwork</a>
            </div>
          </div>
        </div>

        <aside className="lot-dossier">
          <div className="lot-dossier__plate">
            <p className="section-heading__eyebrow">House Dossier</p>
            <h2>{lot.estimate}</h2>
            <p>
              Catalogued for collectors of unusual nerve, decorative ambition, and a markedly
              flexible relationship with ordinary chronology.
            </p>
          </div>

          <dl className="lot-dossier__grid">
            {dossierNotes.map((item) => (
              <div key={item.label} className="lot-dossier__row">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="lot-dossier__panel">
            <p className="section-heading__eyebrow">Handling Advisory</p>
            <h3>{lot.storage[0]}</h3>
            <p>{lot.shipping[0]}</p>
          </div>

          <div className="lot-dossier__panel lot-dossier__panel--dark">
            <p className="section-heading__eyebrow">Curatorial Note</p>
            <h3>{lot.collectionLine}</h3>
            <p>
              The house recommends standing a little too close, reading the label twice, and then
              quietly reconsidering what institutions are allowed to say with full confidence.
            </p>
          </div>
        </aside>
      </div>

      <div className="lot-detail__grid">
        <DetailSection title="Condition" items={lot.condition} />
        <DetailSection title="Provenance" items={lot.provenance} />
        <DetailSection title="Features Include" items={lot.features} />
        <DetailSection title="Important Notes" items={lot.notes} />
        <DetailSection title="Recommended Storage" items={lot.storage} />
        <DetailSection title="Shipping" items={lot.shipping} />
        <DetailSection title="Ideal For" items={lot.idealFor} />
      </div>

      <section className="disclaimer-panel">
        <div>
          <p className="section-heading__eyebrow">House Disclaimer</p>
          <h2>The house remains, at least technically, aware of reality</h2>
          <p>{houseDisclaimer}</p>
        </div>
      </section>
    </section>
  );
}

function DetailSection({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="detail-card">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
