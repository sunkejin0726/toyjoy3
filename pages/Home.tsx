
import React, { useState, useMemo } from 'react';
import { AGE_FILTERS, CATEGORIES } from '../constants';
import { Toy, AppScreen } from '../types';

interface HomeProps {
  toys: Toy[];
  onSelectToy: (toy: Toy) => void;
  onOpenAI: () => void;
  onSelectCategory: (catName: string) => void;
  onUpgradeMember: () => void;
  onNavigate: (screen: AppScreen, data?: any) => void;
}

const BRANDS = ['LEGO', 'Hape', 'Fisher-Price', 'VTech', 'Disney', 'Gund', 'Hasbro', 'B. Toys'];

const Home: React.FC<HomeProps> = ({ toys, onSelectToy, onOpenAI, onSelectCategory, onUpgradeMember, onNavigate }) => {
  const [selectedAge, setSelectedAge] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.classList.contains('dark'));

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(AppScreen.SEARCH_RESULTS, searchQuery);
    }
  };

  const handleDrawerNavigate = (screen: AppScreen, data?: any) => {
    setIsDrawerOpen(false);
    setTimeout(() => {
      onNavigate(screen, data);
    }, 250);
  };

  const filteredToys = useMemo(() => {
    let result = toys;
    if (selectedAge) {
      result = result.filter(toy => {
        if (selectedAge === '0-12 个月') return toy.ageRange.includes('0-') || toy.ageRange.includes('个月');
        if (selectedAge === '1-3 岁') return toy.ageRange.includes('0-3') || toy.ageRange.includes('1-3') || toy.ageRange.includes('2-5');
        if (selectedAge === '3-6 岁') return toy.ageRange.includes('3-6') || toy.ageRange.includes('2-5');
        if (selectedAge === '6岁以上') return toy.ageRange.includes('6') || toy.ageRange.includes('7') || toy.ageRange.includes('8');
        return true;
      });
    }
    return result;
  }, [toys, selectedAge]);

  const drawerItems = [
    { icon: 'account_circle', label: '个人资料', screen: AppScreen.PROFILE },
    { icon: 'inventory_2', label: '我的租赁', screen: AppScreen.RENTALS, data: 0 },
    { icon: 'favorite', label: '我的收藏', screen: AppScreen.PROFILE },
    { icon: 'confirmation_number', label: '优惠券', screen: AppScreen.POINTS },
    { icon: 'location_on', label: '地址管理', screen: AppScreen.ADDRESS },
    { icon: 'menu_book', label: '租借指南', screen: AppScreen.SUPPORT },
    { icon: 'verified_user', label: '安全保障', screen: AppScreen.SUPPORT },
  ];

  return (
    <div className="flex flex-col relative min-h-screen bg-background-light dark:bg-background-dark pb-24">
      {/* Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] animate-in fade-in duration-300" onClick={() => setIsDrawerOpen(false)} />
      )}

      {/* Side Drawer */}
      <div className={`fixed top-0 left-0 bottom-0 w-[280px] bg-white dark:bg-slate-900 z-[70] shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 pt-12 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display"><span className="text-primary">Toy</span>Joy</h2>
            <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 p-2"><span className="material-symbols-outlined">close</span></button>
          </div>
          
          <div 
            className="bg-primary/10 rounded-2xl p-4 flex items-center gap-3 cursor-pointer active:scale-95 transition-transform border border-primary/20" 
            onClick={() => handleDrawerNavigate(AppScreen.MEMBERSHIP)}
          >
            <div className="size-10 rounded-full bg-primary flex items-center justify-center text-slate-900 shadow-sm">
              <span className="material-symbols-outlined text-[20px]">workspace_premium</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-primary-dark">金牌会员 · Lv.3</p>
              <div className="w-full bg-white/50 dark:bg-slate-800 rounded-full h-1 mt-1">
                <div className="bg-primary h-1 rounded-full w-[70%]"></div>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {drawerItems.map((item, i) => (
            <button 
              key={i} 
              onClick={() => handleDrawerNavigate(item.screen, item.data)}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 active:bg-slate-100 dark:active:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 font-bold text-sm"
            >
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">{item.icon}</span>
              {item.label}
            </button>
          ))}
          <div className="h-px bg-slate-100 dark:bg-slate-800 my-4 mx-4" />
          <div className="px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300 font-bold text-sm">
              <span className="material-symbols-outlined text-slate-400">dark_mode</span>夜间模式
            </div>
            <button onClick={toggleDarkMode} className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${isDarkMode ? 'bg-primary' : 'bg-slate-200'}`}>
              <div className={`size-4 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </nav>
        
        <div className="p-6 border-t dark:border-slate-800">
           <button 
             onClick={() => handleDrawerNavigate(AppScreen.SETTINGS)}
             className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-primary transition-colors w-full"
           >
             <span className="material-symbols-outlined text-sm">settings</span>
             系统设置与关于
           </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 pb-2 justify-between sticky top-0 z-50 border-b dark:border-slate-800">
        <div onClick={() => setIsDrawerOpen(true)} className="text-slate-900 dark:text-white flex size-12 items-center justify-start cursor-pointer active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-[28px]">menu</span>
        </div>
        <h2 className="text-slate-900 dark:text-white text-xl font-extrabold flex-1 text-center font-display" onClick={() => onNavigate(AppScreen.HOME)}>
          <span className="text-primary">Toy</span>Joy
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-12 items-center justify-end text-slate-900 dark:text-white active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3 bg-white dark:bg-slate-900">
        <form onSubmit={handleSearchSubmit} className="flex w-full items-stretch rounded-2xl h-12 shadow-sm bg-slate-100 dark:bg-slate-800 border dark:border-slate-700/50 transition-all focus-within:ring-2 focus-within:ring-primary/50 focus-within:bg-white dark:focus-within:bg-slate-700">
          <div className="text-slate-500 dark:text-slate-400 flex items-center justify-center pl-4">
            <span className="material-symbols-outlined text-[22px]">search</span>
          </div>
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white px-3 text-sm placeholder:text-slate-400" 
            placeholder="搜索玩具、品牌或年龄段..." 
          />
          {searchQuery.trim() && (
            <button type="submit" className="text-primary font-bold px-4 text-xs">搜索</button>
          )}
        </form>
      </div>

      {/* Banner */}
      <div className="px-4 py-2">
        <div 
          onClick={() => onNavigate(AppScreen.SEARCH_RESULTS, '上新')}
          className="bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-[24px] min-h-[160px] shadow-lg relative cursor-pointer active:scale-[0.98] transition-all" 
          style={{ backgroundImage: 'linear-gradient(0deg, rgba(0,0,0,0.4) 0%, transparent 60%), url("https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2040&auto=format&fit=crop")' }}>
          <div className="relative p-5">
            <span className="bg-white/90 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block">秋季上新</span>
            <p className="text-white text-2xl font-black">探索秋日趣闻</p>
            <p className="text-white/80 text-xs mt-1">给宝宝的第一个探索礼盒</p>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="px-4 py-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-3 flex justify-around items-center shadow-sm border border-slate-50 dark:border-slate-800">
          {[
            { icon: 'sanitizer', label: '极致消毒' },
            { icon: 'verified', label: '正品保障' },
            { icon: 'recycling', label: '循环共享' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">{item.icon}</span>
              <span className="text-[10px] font-black text-slate-600 dark:text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-4 gap-2 px-4 py-4">
        {CATEGORIES.slice(0, 4).map((cat, i) => (
          <button 
            key={i} 
            onClick={() => onSelectCategory(cat.name)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="size-14 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-primary group-active:scale-90 transition-transform">
              <span className="material-symbols-outlined text-[28px]">{cat.icon}</span>
            </div>
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Age Filters */}
      <div className="mt-4">
        <div className="px-4 pb-4 flex justify-between items-center">
          <h2 className="text-slate-900 dark:text-white text-lg font-black">按年龄找</h2>
          {selectedAge && <button onClick={() => setSelectedAge(null)} className="text-[10px] font-black text-primary uppercase">Clear</button>}
        </div>
        <div className="flex gap-3 px-4 overflow-x-auto hide-scrollbar snap-x">
          {AGE_FILTERS.map((age, i) => {
            const isActive = selectedAge === age.label;
            return (
              <button key={i} onClick={() => setSelectedAge(isActive ? null : age.label)}
                className={`flex h-9 shrink-0 items-center justify-center rounded-2xl border px-5 snap-start transition-all ${
                  isActive ? 'bg-primary border-primary shadow-md' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800'
                }`}>
                <span className={`text-xs font-bold ${isActive ? 'text-slate-900' : 'text-slate-500'}`}>{age.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toys Grid */}
      <div className="mt-8">
        <div className="flex justify-between items-end px-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-primary rounded-full"></div>
            <h2 className="text-slate-900 dark:text-white text-lg font-black">热门推荐</h2>
          </div>
          <button 
            onClick={() => onSelectCategory('益智')}
            className="text-primary text-xs font-black active:scale-95 transition-transform"
          >
            查看更多
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-3 px-4">
          {filteredToys.map((toy) => (
            <div 
              key={toy.id} 
              onClick={() => onSelectToy(toy)} 
              className="flex flex-col gap-2 bg-white dark:bg-slate-800 p-2 rounded-[20px] shadow-sm border border-slate-50 dark:border-slate-700/50 group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-full aspect-square rounded-[16px] overflow-hidden relative bg-slate-50 dark:bg-slate-900">
                <img alt={toy.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={toy.imageUrl} />
                {toy.isFavorite && (
                  <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-sm">
                    <span className="material-symbols-outlined text-rose-500 text-[18px] fill-[1]">favorite</span>
                  </div>
                )}
              </div>
              <div className="px-1 pb-1">
                <p className="text-slate-900 dark:text-white text-[11px] font-black truncate">{toy.name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-primary font-black text-sm">¥{toy.pricePerDay}<span className="text-[8px] text-slate-400 font-normal">/天</span></span>
                  <span className="text-slate-400 text-[8px] font-medium">{toy.ageRange}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand Wall */}
      <div className="mt-10 px-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-5 bg-primary rounded-full"></div>
          <h2 className="text-slate-900 dark:text-white text-lg font-black">大牌玩具商</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {BRANDS.map((brand, i) => (
            <div 
              key={i} 
              onClick={() => onNavigate(AppScreen.CATEGORY, brand)}
              className="shrink-0 bg-white dark:bg-slate-800 px-6 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-center min-w-[100px] active:scale-95 hover:border-primary transition-all cursor-pointer"
            >
              <span className="text-slate-900 dark:text-white font-black italic text-xs">{brand}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Membership Card */}
      <div className="px-4 py-10">
        <div className="relative overflow-hidden rounded-[32px] bg-slate-900 p-6 shadow-2xl border border-white/5">
          <div className="absolute -right-16 -top-16 size-48 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white text-xl font-black italic tracking-tighter uppercase">Joy Club Membership</h3>
                <p className="text-slate-400 text-[10px] mt-1">解锁您的无限玩具库，开启成长新方式</p>
              </div>
              <span className="material-symbols-outlined text-primary text-4xl">workspace_premium</span>
            </div>
            <button 
              onClick={onUpgradeMember}
              className="w-full bg-primary text-slate-900 h-13 rounded-2xl font-black text-sm shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              立即办理会员
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
