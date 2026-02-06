
import React, { useState } from 'react';
import { AppScreen } from '../../types';

interface SettingsProps {
  onBack: () => void;
  onNavigate: (screen: AppScreen, data?: any) => void;
}

const Settings: React.FC<SettingsProps> = ({ onBack, onNavigate }) => {
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.classList.contains('dark'));
  const [notifications, setNotifications] = useState(true);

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

  const handleClearCache = () => {
    const confirmClear = window.confirm('确定要清除缓存吗？这不会影响您的订单数据。');
    if (confirmClear) {
      alert('缓存清理成功！');
    }
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm('确定要退出当前账号吗？');
    if (confirmLogout) {
      window.location.reload(); // 模拟退出，刷新应用回到欢迎页
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold text-lg">设置</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-6">
        {/* Account Section */}
        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 mb-3">账户设置</h3>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 overflow-hidden shadow-sm">
            <button 
              onClick={() => onNavigate(AppScreen.EDIT_PROFILE)}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b dark:border-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">person_outline</span>
                <span className="text-sm font-bold">编辑个人资料</span>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
            <button 
              onClick={() => onNavigate(AppScreen.ACCOUNT_SECURITY)}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">lock_open</span>
                <span className="text-sm font-bold">账号与安全</span>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Preferences Section */}
        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 mb-3">应用偏好</h3>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4 border-b dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">dark_mode</span>
                <span className="text-sm font-bold">深色模式</span>
              </div>
              <button 
                onClick={toggleDarkMode}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${isDarkMode ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
              >
                <div className={`size-4 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 border-b dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">notifications_active</span>
                <span className="text-sm font-bold">消息通知</span>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${notifications ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
              >
                <div className={`size-4 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${notifications ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            <button 
              onClick={handleClearCache}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">delete_sweep</span>
                <span className="text-sm font-bold">清除缓存</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold">24.5 MB</span>
            </button>
          </div>
        </section>

        {/* About Section */}
        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 mb-3">关于 ToyJoy</h3>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 overflow-hidden shadow-sm">
            <button 
              onClick={() => onNavigate(AppScreen.AGREEMENTS, 'service')}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b dark:border-slate-800"
            >
              <span className="text-sm font-bold">用户服务协议</span>
              <span className="material-symbols-outlined text-slate-300 text-lg">open_in_new</span>
            </button>
            <button 
              onClick={() => onNavigate(AppScreen.AGREEMENTS, 'privacy')}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b dark:border-slate-800"
            >
              <span className="text-sm font-bold">隐私政策</span>
              <span className="material-symbols-outlined text-slate-300 text-lg">open_in_new</span>
            </button>
            <div className="flex items-center justify-between p-4">
              <span className="text-sm font-bold">当前版本</span>
              <span className="text-[10px] font-black text-slate-400">v2.4.0 (Stable)</span>
            </div>
          </div>
        </section>

        {/* Logout */}
        <div className="pt-4 pb-12">
          <button 
            onClick={handleLogout}
            className="w-full h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-500 font-bold text-sm active:scale-95 transition-all flex items-center justify-center gap-2 border border-rose-100 dark:border-rose-900/50"
          >
            <span className="material-symbols-outlined">logout</span>
            退出当前账号
          </button>
          <p className="text-[10px] text-slate-400 text-center mt-6 uppercase tracking-widest font-bold">
            Made with ❤️ for children's growth
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
