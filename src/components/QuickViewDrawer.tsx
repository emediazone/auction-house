import { Link } from 'react-router-dom';
import type { Lot } from '../types';

interface QuickViewDrawerProps {
  lot: Lot | null;
  watched: boolean;
  onClose: () => void;
  onInquiry: (lot: Lot, action: 'condition-report' | 'register-interest') => void;
  onToggleWatch: (lotId: string) => void;
}

export function QuickViewDrawer({
  lot,
  watched,
  onClose,
  onInquiry,
  onToggleWatch,
}: QuickViewDrawerProps) {
  if (!lot) {
    return null;
  }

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

  return (
    <div className="overlay-shell" role="presentation">
      <button
        aria-label="Close quick view"
        className="overlay-backdrop"
        onClick={onClose}
        type="button"
      />

      <aside aria-label={`Quick view for ${lot.title}`} className="drawer">
        <div className="drawer__header">
          <div>
            <p className="section-heading__eyebrow">Quick View</p>
            <h2>{lot.title}</h2>
            <p>{lot.collectionLine}</p>
          </div>
          <button className="drawer__close" onClick={onClose} type="button">
            Close
          </button>
        </div>

        <img className="drawer__image" src={lot.image} alt={lot.imageAlt} />

        <div className="drawer__meta">
          <span>Lot {lot.lotNumber}</span>
          <span>{lot.status}</span>
          <span>{lot.estimate}</span>
        </div>

        <p className="drawer__teaser">{lot.teaser}</p>

        <div className="drawer__list-block">
          <h3>Condition</h3>
          <ul>
            {lot.condition.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="drawer__list-block">
          <h3>Important Notes</h3>
          <ul>
            {lot.notes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="drawer__actions">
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
          <Link className="button button--ghost" onClick={onClose} to={`/lots/${lot.slug}`}>
            Open Full Lot
          </Link>
        </div>
      </aside>
    </div>
  );
}
