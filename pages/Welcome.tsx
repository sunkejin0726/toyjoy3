
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="relative h-screen flex flex-col items-center justify-between bg-white dark:bg-slate-950 overflow-hidden">
      {/* Background Section with improved image and overlay */}
      <div className="w-full h-[60vh] relative rounded-b-[48px] overflow-hidden shadow-2xl transition-all duration-500">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-pulse-slow"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=2075&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-950 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-black/5"></div>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-6 pb-12 w-full z-10 overflow-y-auto">
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="size-12 rounded-2xl bg-primary flex items-center justify-center text-slate-900 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-3xl font-bold">toys</span>
          </div>
          <h2 className="text-primary font-black tracking-[4px] text-xs uppercase">ToyJoy Premium</h2>
        </div>

        <h1 className="text-slate-900 dark:text-white tracking-tight text-[34px] font-black leading-[1.1] text-center mb-5">
          让童年更有趣<br /><span className="text-primary">让爱不闲置</span>
        </h1>

        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed text-center px-4 mb-10">
          精选全球大牌好物，32道工序严苛消毒<br />
          给宝宝最好的成长陪伴
        </p>

        <div className="flex gap-8 mb-12 justify-center w-full">
          {[
            { icon: 'sanitizer', label: '深层消毒' },
            { icon: 'verified', label: '正品采购' },
            { icon: 'eco', label: '环保共享' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="size-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-primary border border-slate-100 dark:border-slate-800">
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="w-full">
          <button
            onClick={onStart}
            className="w-full flex items-center justify-center rounded-2xl h-16 px-6 bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all text-slate-900 text-lg font-black shadow-xl shadow-primary/20"
          >
            <span>立即开启探索</span>
            <span className="material-symbols-outlined ml-2 text-2xl">arrow_right_alt</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
