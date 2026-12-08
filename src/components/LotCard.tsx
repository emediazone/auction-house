import { Link } from 'react-router-dom';
import { PlatePreview } from './PlatePreview';
import type { Lot } from '../types';

interface LotCardProps {
  lot: Lot;
  watched: boolean;
  onQuickView: (lot: Lot) => void;
  onInquiry: (lot: Lot, action: 'condition-report' | 'register-interest') => void;
  onToggleWatch: (lotId: string) => void;
}

export function LotCard({
  lot,
  watched,
  onQuickView,
  onInquiry,
  onToggleWatch,
}: LotCardProps) {
  const primaryInquiryAction =
    lot.ctaLabel === 'Request Condition Report'
      ? 'condition-report'
      : 'register-interest';

  return (
    <article className={`lot-card lot-card--${lot.orientation}`}>
      <div className="lot-card__media">
        <Link to={'/lots/' + lot.slug} aria-label={'Inspect lot ' + lot.lotNumber + ': ' + lot.title}>
          <PlatePreview lot={lot} />
        </Link>
      </div>

      <div className="lot-card__body">
        <span className="lot-card__stamp">{lot.status}</span>
        <p className="lot-card__number">Lot {lot.lotNumber}</p>
        <h3>{lot.title}</h3>
        <p className="lot-card__subtitle">{lot.subtitle}</p>
        <p className="lot-card__collection">{lot.collectionLine}</p>

        <div className="lot-card__badges" aria-label="Lot metadata">
          <span>{lot.category}</span>
          <span>{lot.era}</span>
          <span>{lot.riskLevel} hazard</span>
          <span>{lot.storageDifficulty} storage</span>
        </div>

        <p className="lot-card__estimate">{lot.estimate}</p>
        <p className="lot-card__teaser">{lot.teaser}</p>

        <div className="lot-card__actions">
          <Link className="button button--primary" to={`/lots/${lot.slug}`}>
            View Lot
          </Link>
          <button
            className="button button--secondary"
            onClick={() => onQuickView(lot)}
            type="button"
          >
            Quick View
          </button>
          <button
            className="button button--ghost"
            onClick={() => onInquiry(lot, primaryInquiryAction)}
            type="button"
          >
            {lot.ctaLabel}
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
    </article>
  );
}
