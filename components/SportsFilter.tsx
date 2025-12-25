
import React from 'react';
import { CATEGORIES, CATEGORY_ICONS } from '../constants';

interface SportsFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const SportsFilter: React.FC<SportsFilterProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex items-center space-x-3 overflow-x-auto pb-4 no-scrollbar">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`flex-shrink-0 flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all duration-300 border ${
            activeCategory === cat
              ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/20 scale-105'
              : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-500 dark:text-gray-400 hover:border-red-500/50 hover:text-red-600 dark:hover:text-white'
          }`}
        >
          <i className={`fa-solid ${CATEGORY_ICONS[cat] || 'fa-star'} ${activeCategory === cat ? 'text-white' : 'text-red-500/50'}`}></i>
          <span>{cat}</span>
        </button>
      ))}
    </div>
  );
};

export default SportsFilter;
