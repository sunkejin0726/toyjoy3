
import React from 'react';
import { AppScreen } from '../types';

interface NavigationProps {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, setScreen }) => {
  const navItems = [
    { id: AppScreen.HOME, label: '首页', icon: 'home' },
    { id: AppScreen.CATEGORY, label: '玩具商城', icon: 'category' },
    { id: AppScreen.CART, label: '我的玩具', icon: 'shopping_bag' },
    { id: AppScreen.PROFILE, label: '个人中心', icon: 'person' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            currentScreen === item.id ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <span className={`material-symbols-outlined text-[24px] ${currentScreen === item.id ? 'filled' : ''}`}>
            {item.icon}
          </span>
          <span className={`text-[10px] ${currentScreen === item.id ? 'font-bold' : 'font-medium'}`}>
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default Navigation;
