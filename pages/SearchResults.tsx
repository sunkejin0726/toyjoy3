
import React, { useMemo, useState } from 'react';
import { Toy } from '../types';

interface SearchResultsProps {
  toys: Toy[];
  query: string;
  onBack: () => void;
  onSelectToy: (toy: Toy) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ toys, query, onBack, onSelectToy }) => {
  const [localQuery, setLocalQuery] = useState(query);

  const results = useMemo(() => {
    const q = localQuery.toLowerCase().trim();
    if (!q) return [];
    return toys.filter(toy => 
      toy.name.toLowerCase().includes(q) || 
      toy.brand.toLowerCase().includes(q) || 
      toy.category.toLowerCase().includes(q)
    );
  }, [toys, localQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Search Header */}
      <div className="sticky top-0 z-50 bg-white dark:bg-slate-900/95 backdrop-blur-md p-4 flex items-center gap-3 border-b dark:border-slate-800">
        <button onClick={onBack} className="text-slate-900 dark:text-white p-1">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <form onSubmit={handleSearch} className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-xl h-10 flex items-center px-3 border dark:border-slate-700/50">
          <span className="material-symbols-outlined text-slate-400 text-xl mr-2">search</span>
          <input 
            autoFocus
            className="bg-transparent border-none focus:ring-0 text-sm w-full p-0 text-slate-900 dark:text-white" 
            placeholder="搜索更多玩具..." 
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
        </form>
      </div>

      <div className="p-4 flex-1">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
            {localQuery ? `搜索 "${localQuery}" 的结果` : '搜索结果'}
          </h2>
          <span className="text-slate-400 text-[10px] font-bold">{results.length} 件相关商品</span>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {results.map((toy) => (
              <div 
                key={toy.id} 
                onClick={() => onSelectToy(toy)} 
                className="flex flex-col gap-2 bg-white dark:bg-slate-800 p-2 rounded-[24px] shadow-sm border border-slate-50 dark:border-slate-700/50 group active:scale-95 transition-transform"
              >
                <div className="w-full aspect-square rounded-[20px] overflow-hidden relative bg-slate-50 dark:bg-slate-900">
                  <img alt={toy.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={toy.imageUrl} />
                  {toy.isFavorite && (
                    <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-sm">
                      <span className="material-symbols-outlined text-rose-500 text-[14px] fill-[1]">favorite</span>
                    </div>
                  )}
                </div>
                <div className="px-1 pb-2">
                  <p className="text-slate-900 dark:text-white text-xs font-black truncate leading-tight">{toy.name}</p>
                  <p className="text-slate-400 text-[10px] mt-0.5">{toy.brand}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-primary font-black text-sm">¥{toy.pricePerDay}<span className="text-[8px] text-slate-400 font-normal">/天</span></span>
                    <span className="text-slate-400 text-[8px] font-medium">{toy.ageRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in">
            <div className="size-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300 mb-4">
              <span className="material-symbols-outlined text-4xl">search_off</span>
            </div>
            <p className="text-slate-900 dark:text-white font-bold">没有找到相关玩具</p>
            <p className="text-slate-400 text-xs mt-1">换个关键词试试看吧</p>
          </div>
        )}
      </div>

      <div className="p-8 text-center opacity-30 mt-auto">
        <p className="text-[10px] font-black uppercase tracking-[5px]">ToyJoy Discovery</p>
      </div>
    </div>
  );
};

export default SearchResults;
