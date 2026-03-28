import { useState } from 'react';
import { LotCard } from '../components/LotCard';
import { FilterBar } from '../components/FilterBar';
import { lots } from '../data/lots';
import type { Lot, LotFilterState } from '../types';

interface LotsPageProps {
  watchedLotIds: string[];
  onQuickView: (lot: Lot) => void;
  onInquiry: (lot: Lot, action: 'condition-report' | 'register-interest') => void;
  onToggleWatch: (lotId: string) => void;
}

const initialFilters: LotFilterState = {
  category: 'All',
  era: 'All',
  riskLevel: 'All',
  storageDifficulty: 'All',
  sortBy: 'lotNumber',
};

function sortLots(items: Lot[], sortBy: LotFilterState['sortBy']) {
  const sorted = [...items];

  if (sortBy === 'estimate') {
    sorted.sort((left, right) => right.estimateValue - left.estimateValue);
  } else if (sortBy === 'scandal') {
    sorted.sort((left, right) => right.scandal - left.scandal);
  } else {
    sorted.sort((left, right) => left.lotNumber - right.lotNumber);
  }

  return sorted;
}

export function LotsPage({
  watchedLotIds,
  onQuickView,
  onInquiry,
  onToggleWatch,
}: LotsPageProps) {
  const [filters, setFilters] = useState<LotFilterState>(initialFilters);

  const filteredLots = sortLots(
    lots.filter((lot) => {
      const matchesCategory = filters.category === 'All' || lot.category === filters.category;
      const matchesEra = filters.era === 'All' || lot.era === filters.era;
      const matchesRisk = filters.riskLevel === 'All' || lot.riskLevel === filters.riskLevel;
      const matchesStorage =
        filters.storageDifficulty === 'All' ||
        lot.storageDifficulty === filters.storageDifficulty;

      return matchesCategory && matchesEra && matchesRisk && matchesStorage;
    }),
    filters.sortBy,
  );

  return (
    <section className="page-shell page-shell--wide">
      <SectionIntro />

      <FilterBar
        categories={[...new Set(lots.map((lot) => lot.category))]}
        eras={[...new Set(lots.map((lot) => lot.era))]}
        filters={filters}
        onChange={setFilters}
        resultCount={filteredLots.length}
        riskLevels={[...new Set(lots.map((lot) => lot.riskLevel))]}
        storageDifficulties={[...new Set(lots.map((lot) => lot.storageDifficulty))]}
      />

      <div className="catalogue-grid">
        {filteredLots.map((lot) => (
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
  );
}

function SectionIntro() {
  return (
    <div className="page-intro">
      <p className="section-heading__eyebrow">Catalogue</p>
      <h1>All lots presently available for measured disbelief</h1>
      <p>
        Browse by era, hazard class, or storage burden. Sort by estimate if you are wealthy,
        by scandal potential if you are honest, or by lot number if you are still pretending this
        is normal.
      </p>
    </div>
  );
}
