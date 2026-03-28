import { Link } from 'react-router-dom';
import { LotCard } from '../components/LotCard';
import { SectionHeading } from '../components/SectionHeading';
import { homeSections, lots, saleHighlights } from '../data/lots';
import type { Lot } from '../types';

interface HomePageProps {
  watchedLotIds: string[];
  onQuickView: (lot: Lot) => void;
  onInquiry: (lot: Lot, action: 'condition-report' | 'register-interest') => void;
  onToggleWatch: (lotId: string) => void;
}

export function HomePage({
  watchedLotIds,
  onQuickView,
  onInquiry,
  onToggleWatch,
}: HomePageProps) {
  const featuredLots = lots.filter((lot) => lot.featured);
  const scandalLots = [...lots].sort((left, right) => right.scandal - left.scandal).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="section-heading__eyebrow">Spring Evening Sale</p>
          <h1>Historically impossible. Professionally presented.</h1>
          <p className="hero__lede">
            A luxury catalogue of eight lots spanning imperial machinery, sacred transport,
            miracle residue, museum confusion, and one microwave whose aura should frankly
            have legal representation.
          </p>

          <div className="hero__actions">
            <Link className="button button--primary" to="/lots">
              Browse Catalogue
            </Link>
            <Link className="button button--secondary" to="/conditions-of-sale">
              Review Conditions
            </Link>
          </div>

          <div className="hero__catalogue-note">
            <div>
              <p className="section-heading__eyebrow">Sale 01</p>
              <h2>Evening Catalogue of Historical Overreach</h2>
            </div>
            <div className="hero__catalogue-meta">
              <span>Warsaw saleroom</span>
              <span>Eight lots</span>
              <span>Display only, mercifully</span>
            </div>
          </div>

          <div className="hero__metrics">
            <div>
              <span>8</span>
              <p>Lots of escalating concern</p>
            </div>
            <div>
              <span>0</span>
              <p>Verified chronological restraints</p>
            </div>
            <div>
              <span>1</span>
              <p>House disclaimer attempting its best</p>
            </div>
          </div>
        </div>

        <div className="hero__media">
          <img
            src="/images/alexander-carburetor.png"
            alt="A dramatic catalogue image of the Alexander carburetor."
          />
          <div className="hero__tag hero__tag--top">Catalogue raisonne, morally loosened</div>
          <div className="hero__plaque">
            <p>Featured Lot</p>
            <h2>Alexander III Carburetor</h2>
            <span>Not recommended for modern vehicles.</span>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="saleroom-strip">
          {scandalLots.map((lot) => (
            <article key={lot.id} className="saleroom-strip__card">
              <p className="section-heading__eyebrow">High Concern Lot {lot.lotNumber}</p>
              <h2>{lot.title}</h2>
              <p>{lot.estimate}</p>
              <Link className="text-link" to={`/lots/${lot.slug}`}>
                Inspect the dossier
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section content-section--narrow">
        <SectionHeading
          eyebrow="Featured Lots"
          title="A sale catalogue assembled with conviction rather than restraint"
          intro="Each lot has been selected for decorative excellence, escalating liability, and the ability to make an otherwise normal person say an extraordinary sentence with a straight face."
        />

        <div className="featured-grid">
          {featuredLots.map((lot) => (
            <LotCard
              key={lot.id}
              lot={lot}
              watched={watchedLotIds.includes(lot.id)}
              onInquiry={onInquiry}
              onQuickView={onQuickView}
              onToggleWatch={onToggleWatch}
            />
          ))}
        </div>
      </section>

      <section className="content-section content-section--paper">
        <div className="editorial-layout">
          <div className="editorial-grid">
            {homeSections.map((section) => (
              <article key={section.id} className="editorial-card">
                <p className="section-heading__eyebrow">{section.eyebrow}</p>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </article>
            ))}
          </div>

          <aside className="house-ledger">
            <p className="section-heading__eyebrow">House Ledger</p>
            <h2>Selected assurances from the front desk</h2>
            <ul>
              <li>Every estimate is fictional and delivered with magnificent posture.</li>
              <li>Every lot includes storage advice because chaos without administration is just laziness.</li>
              <li>Every provenance chain contains at least one person described as unusually composed.</li>
            </ul>
            <p className="house-ledger__note">
              The house neither confirms nor denies laughing first and writing the paperwork later.
            </p>
          </aside>
        </div>
      </section>

      <section className="content-section">
        <div className="editorial-grid editorial-grid--highlights">
          {saleHighlights.map((item) => (
            <article key={item.title} className="editorial-card editorial-card--highlight">
              <p className="section-heading__eyebrow">{item.eyebrow}</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="saleroom-banner">
          <p className="section-heading__eyebrow">From The Rostrum</p>
          <h2>
            The catalogue proceeds from antiquity to cryogenic culpability with admirable poise and
            no measurable self-preservation instinct.
          </h2>
        </div>
      </section>

      <section className="content-section sale-banner">
        <div>
          <p className="section-heading__eyebrow">Private Viewings</p>
          <h2>Appointments available by letter, whispered referral, or sheer nerve.</h2>
        </div>
        <Link className="button button--primary" to="/contact">
          Contact Client Services
        </Link>
      </section>
    </>
  );
}
