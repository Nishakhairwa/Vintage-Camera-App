import React from 'react';
import type { Filter } from '../types';
import { PREVIEW_IMAGE_SRC } from '../assets';

interface FilterSelectorProps {
  filters: Filter[];
  selectedFilter: Filter;
  onSelectFilter: (filter: Filter) => void;
}

const FilterSelector: React.FC<FilterSelectorProps> = ({ filters, selectedFilter, onSelectFilter }) => {
  return (
    <div className="w-full p-2 bg-stone-100/50 rounded-lg max-h-48 overflow-y-auto hide-scrollbar">
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
        {filters.map((filter) => (
          <button
            key={filter.name}
            title={filter.name}
            onClick={() => onSelectFilter(filter)}
            className={`relative flex flex-col items-center cursor-pointer rounded-md overflow-hidden transition-all duration-200 group focus:outline-none
              ${selectedFilter.name === filter.name 
                ? 'ring-2 ring-offset-2 ring-offset-amber-50 ring-stone-800' 
                : 'ring-1 ring-stone-200 hover:ring-stone-500'
              }`}
          >
            <div className="w-full aspect-square bg-stone-200">
              <img
                src={PREVIEW_IMAGE_SRC}
                alt={`${filter.name} filter preview`}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ${filter.class}`}
              />
            </div>
            <span 
              className={`w-full text-center text-xs font-medium py-0.5 absolute bottom-0 transition-colors
              ${selectedFilter.name === filter.name 
                ? 'bg-stone-800 text-amber-50'
                : 'bg-white/70 text-stone-700 group-hover:bg-white'
              }`}
            >
              {filter.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterSelector;