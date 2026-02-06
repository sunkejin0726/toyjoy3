
import React, { useState, useEffect } from 'react';
import { CATEGORIES } from '../constants';
import { Toy } from '../types';

interface CategoryProps {
  toys: Toy[];
  onBack: () => void;
  onSelectToy: (toy: Toy) => void;
  initialCategory?: string | null;
}

const Category: React.FC<CategoryProps> = ({ toys, onBack, onSelectToy, initialCategory }) => {
  const [activeCategory, setActiveCategory] = useState(initialCategory || '益智');

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredToys = toys.filter(t => 
    t.category === activeCategory || t.brand.toLowerCase().includes(activeCategory.toLowerCase())
  );

  const isBrand = !CATEGORIES.some(c => c.name === activeCategory);

  return (
    <div className="h-screen flex flex-col bg-background-light dark:bg-background-dark overflow-hidden">
      <div className="flex items-center p-4 pb-2 shrink-0">
        <button onClick={onBack} className="flex size-12 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold flex-1 text-center pr-12">
          {isBrand ? '品牌馆' : '玩具商城'}
        </h2>
      </div>

      <div className="px-4 py-2 shrink-0">
        <div className="flex items-stretch rounded-xl shadow-sm border dark:border-gray-700 bg-white dark:bg-slate-800 h-12 overflow-hidden focus-within:ring-2 focus-within:ring-primary/50">
          <input className="w-full bg-transparent border-none focus:ring-0 px-4 text-sm" placeholder="搜索玩具或品牌..." />
          <div className="text-slate-400 flex items-center justify-center pr-4">
            <span className="material-symbols-outlined">search</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden mt-2 border-t dark:border-gray-800">
        <div className="w-[90px] flex-shrink-0 flex flex-col bg-slate-100 dark:bg-slate-950 overflow-y-auto hide-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex flex-col items-center justify-center py-5 border-l-[4px] transition-colors ${
                activeCategory === cat.name 
                  ? 'bg-white dark:bg-slate-800 border-primary text-primary' 
                  : 'border-transparent text-slate-400'
              }`}
            >
              <span className={`material-symbols-outlined mb-1 ${activeCategory === cat.name ? 'fill-[1]' : ''}`}>
                {cat.icon}
              </span>
              <p className="text-[11px] font-bold text-center leading-tight">{cat.name}</p>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-900 p-5 pb-20">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-slate-900 dark:text-white text-xl font-black italic">{activeCategory}</h3>
            <span className="text-xs text-slate-400 font-medium">{filteredToys.length} 件商品</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {filteredToys.length > 0 ? (
              filteredToys.map((toy) => (
                <div key={toy.id} onClick={() => onSelectToy(toy)} className="flex flex-col gap-2 group cursor-pointer animate-in fade-in zoom-in-95 duration-200">
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-800 shadow-sm">
                    <img src={toy.imageUrl} alt={toy.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    {toy.isFavorite && (
                      <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-sm">
                        <span className="material-symbols-outlined text-rose-500 text-[14px] fill-[1]">favorite</span>
                      </div>
                    )}
                  </div>
                  <div className="px-1">
                    <p className="text-slate-900 dark:text-white text-xs font-bold leading-tight line-clamp-2">{toy.name}</p>
                    <p className="text-slate-400 text-[10px] font-medium mt-0.5">{toy.ageRange}</p>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-primary text-xs font-black">¥{toy.pricePerDay}</span>
                      <span className="text-[8px] text-slate-400">/天</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 py-20 text-center flex flex-col items-center gap-4 animate-in fade-in">
                <div className="size-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-300 text-3xl">sentiment_dissatisfied</span>
                </div>
                <p className="text-slate-400 text-sm font-bold">该品牌 or 分类暂无商品</p>
                <button 
                  onClick={() => setActiveCategory('益智')}
                  className="text-primary text-xs font-black px-4 py-2 border border-primary rounded-full"
                >
                  去看看益智玩具
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
