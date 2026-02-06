
import React from 'react';
import { AppScreen, UserProfile, Toy } from '../types';

interface ProfileProps {
  onBack: () => void;
  onNavigate: (screen: AppScreen, data?: any) => void;
  points: number;
  user: UserProfile;
  toys: Toy[];
}

const Profile: React.FC<ProfileProps> = ({ onBack, onNavigate, points, user, toys }) => {
  const favoriteToys = toys.filter(t => t.isFavorite);

  return (
    <div className="relative flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-10">
      <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 justify-between">
        <button onClick={onBack} className="flex size-12 items-center justify-start text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center font-display">个人中心</h2>
        <div className="flex w-12 items-center justify-end">
          <button 
            onClick={() => onNavigate(AppScreen.SETTINGS)}
            className="flex size-12 items-center justify-center text-slate-400"
          >
            <span className="material-symbols-outlined text-[24px]">settings</span>
          </button>
        </div>
      </div>

      <div className="flex p-4 flex-col items-center">
        <div className="flex w-full flex-col gap-4 items-center mt-2">
          <div className="relative">
            <div 
              className="bg-center bg-no-repeat bg-cover rounded-full h-24 w-24 shadow-lg ring-4 ring-white dark:ring-slate-800" 
              style={{ backgroundImage: `url("${user.avatar}")` }}
            ></div>
            <div 
              className="absolute bottom-0 right-0 bg-primary text-slate-900 rounded-full p-1 shadow-md border-2 border-white dark:border-slate-800 cursor-pointer"
              onClick={() => onNavigate(AppScreen.EDIT_PROFILE)}
            >
              <span className="material-symbols-outlined text-[14px]">edit</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-1">
            <h1 className="text-xl font-bold">{user.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-400 border border-amber-200">
                <span className="material-symbols-outlined text-[12px] fill-[1]">military_tech</span>
                {user.level}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Points & Wallet Summary */}
      <div className="px-4 mt-2">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 flex justify-around shadow-sm border dark:border-slate-800">
          <button onClick={() => onNavigate(AppScreen.POINTS)} className="flex flex-col items-center gap-1">
            <span className="text-lg font-black text-slate-900 dark:text-white">{points}</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">积分积分</span>
          </button>
          <div className="w-px h-8 bg-slate-100 dark:bg-slate-700 self-center"></div>
          <button onClick={() => onNavigate(AppScreen.POINTS)} className="flex flex-col items-center gap-1">
            <span className="text-lg font-black text-slate-900 dark:text-white">¥12.00</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">返现钱包</span>
          </button>
          <div className="w-px h-8 bg-slate-100 dark:bg-slate-700 self-center"></div>
          <button onClick={() => onNavigate(AppScreen.DEPOSIT)} className="flex flex-col items-center gap-1">
            <span className="text-lg font-black text-slate-900 dark:text-white">¥150.00</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">当前押金</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 pt-6">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold">我的租赁</h3>
          <button onClick={() => onNavigate(AppScreen.RENTALS, 0)} className="text-xs text-primary font-bold">全部订单</button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: '待发货', icon: 'package_2', tab: 0 },
            { label: '归还中', icon: 'local_shipping', tab: 1 },
            { label: '待评价', icon: 'rate_review', tab: 2 }
          ].map((item, i) => (
            <button 
              key={i} 
              onClick={() => onNavigate(AppScreen.RENTALS, item.tab)}
              className="flex flex-col gap-2 rounded-2xl bg-white dark:bg-slate-800 p-3 items-center justify-center shadow-sm active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[24px] text-slate-400">{item.icon}</span>
              <span className="text-[11px] font-bold">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* My Favorites Section */}
      <div className="flex flex-col gap-3 px-4 pt-8">
        <h3 className="text-base font-bold">我的收藏</h3>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {favoriteToys.length > 0 ? (
            favoriteToys.map(toy => (
              <div 
                key={toy.id} 
                onClick={() => onNavigate(AppScreen.DETAIL, toy)}
                className="flex flex-col gap-2 shrink-0 w-32 bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-slate-50 dark:border-slate-800 active:scale-95 transition-transform cursor-pointer"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-100">
                  <img src={toy.imageUrl} className="w-full h-full object-cover" alt={toy.name} />
                </div>
                <p className="text-[10px] font-bold truncate">{toy.name}</p>
                <p className="text-primary text-xs font-black">¥{toy.pricePerDay}<span className="text-[8px] text-slate-400">/天</span></p>
              </div>
            ))
          ) : (
            <div className="w-full py-8 text-center bg-white dark:bg-slate-800 rounded-2xl border-2 border-dashed border-slate-100 dark:border-slate-800">
               <span className="material-symbols-outlined text-slate-300">favorite_border</span>
               <p className="text-[10px] text-slate-400 font-bold mt-2">暂无收藏商品</p>
            </div>
          )}
          <button 
            onClick={() => onNavigate(AppScreen.HOME)}
            className="shrink-0 w-32 aspect-[4/5] rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-2 text-slate-400 active:bg-slate-50 dark:active:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">add</span>
            <span className="text-[10px] font-bold">去看看</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-4 pt-8">
        <h3 className="text-base font-bold">更多服务</h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl border dark:border-slate-800 divide-y dark:divide-slate-800 overflow-hidden shadow-sm">
          {[
            { title: '地址管理', icon: 'location_on', screen: AppScreen.ADDRESS },
            { title: '积分中心', icon: 'stars', screen: AppScreen.POINTS },
            { title: '帮助中心', icon: 'support_agent', screen: AppScreen.SUPPORT },
            { title: '意见反馈', icon: 'feedback', screen: AppScreen.FEEDBACK }
          ].map((item, i) => (
            <button 
              key={i} 
              onClick={() => onNavigate(item.screen)}
              className="flex w-full items-center justify-between p-4 active:bg-slate-50 dark:active:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">{item.icon}</span>
                <span className="text-sm font-bold">{item.title}</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 text-lg">chevron_right</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
