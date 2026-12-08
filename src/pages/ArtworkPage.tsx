import { Link } from 'react-router-dom';
import { lots } from '../data/lots';
import { PlatePreview } from '../components/PlatePreview';

export function ArtworkPage() {
  return (
    <section className="page-shell">
      <header className="page-intro">
        <p className="section-heading__eyebrow">Ptolemy &amp; Partners / Plate Register</p>
        <h1>The Print Room</h1>
        <p>{lots.length} catalogue plates from the evening sale. Select a plate to inspect its lot, or open the full-size artwork to examine the small print.</p>
      </header>
      <div className="print-register">
        {lots.map((lot) => (
          <figure key={lot.id} className="print-plate">
            <Link to={'/lots/' + lot.slug} aria-label={'Inspect lot ' + lot.lotNumber + ': ' + lot.title}>
              <PlatePreview lot={lot} />
            </Link>
            <figcaption>
              <p className="section-heading__eyebrow">Plate {String(lot.lotNumber).padStart(2, '0')}</p>
              <h2><Link to={'/lots/' + lot.slug}>{lot.title}</Link></h2>
              <a className="text-link" href={lot.image} aria-label={'Open full-size artwork for lot ' + lot.lotNumber}>Open full-size artwork</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
