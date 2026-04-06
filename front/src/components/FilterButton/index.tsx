import React from 'react';
import type { FilterButtonProps } from './types/filterButton.types';

export const FilterButton: React.FC<FilterButtonProps> = ({ active, onClick, label }) => {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
        active 
          ? 'bg-white text-blue-600 shadow-sm' 
          : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
      }`}
    >
      {label}
    </button>
  );
};