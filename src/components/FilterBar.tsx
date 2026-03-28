import type { LotFilterState, SortOption } from '../types';

interface FilterBarProps {
  filters: LotFilterState;
  categories: string[];
  eras: string[];
  riskLevels: string[];
  storageDifficulties: string[];
  resultCount: number;
  onChange: (next: LotFilterState) => void;
}

const sortLabels: Record<SortOption, string> = {
  lotNumber: 'Lot Number',
  estimate: 'Estimate',
  scandal: 'Scandal Potential',
};

export function FilterBar({
  filters,
  categories,
  eras,
  riskLevels,
  storageDifficulties,
  resultCount,
  onChange,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Catalogue filters">
      <div className="filter-bar__summary">
        <p className="section-heading__eyebrow">Catalogue Controls</p>
        <h2>{resultCount} lots currently compromising the record</h2>
      </div>

      <div className="filter-grid">
        <label>
          Category
          <select
            value={filters.category}
            onChange={(event) =>
              onChange({ ...filters, category: event.target.value })
            }
          >
            <option value="All">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Historical Era
          <select
            value={filters.era}
            onChange={(event) => onChange({ ...filters, era: event.target.value })}
          >
            <option value="All">All eras</option>
            {eras.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Metaphysical Hazard
          <select
            value={filters.riskLevel}
            onChange={(event) =>
              onChange({ ...filters, riskLevel: event.target.value })
            }
          >
            <option value="All">Any hazard class</option>
            {riskLevels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Storage Difficulty
          <select
            value={filters.storageDifficulty}
            onChange={(event) =>
              onChange({ ...filters, storageDifficulty: event.target.value })
            }
          >
            <option value="All">Any storage burden</option>
            {storageDifficulties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Sort By
          <select
            value={filters.sortBy}
            onChange={(event) =>
              onChange({
                ...filters,
                sortBy: event.target.value as SortOption,
              })
            }
          >
            {Object.entries(sortLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <button
          className="button button--ghost"
          onClick={() =>
            onChange({
              category: 'All',
              era: 'All',
              riskLevel: 'All',
              storageDifficulty: 'All',
              sortBy: 'lotNumber',
            })
          }
          type="button"
        >
          Reset filters
        </button>
      </div>
    </section>
  );
}
