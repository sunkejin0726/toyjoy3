
import React from 'react';

interface OrderSuccessProps {
  onGoRentals: () => void;
  onGoHome: () => void;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ onGoRentals, onGoHome }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-950 p-6 text-center animate-in fade-in duration-500">
      <div className="size-24 rounded-full bg-green-500 flex items-center justify-center text-white mb-6 shadow-xl shadow-green-500/20 animate-in zoom-in duration-500">
        <span className="material-symbols-outlined text-5xl">check</span>
      </div>
      
      <h2 className="text-2xl font-black text-slate-900 dark:text-white">租赁成功！</h2>
      <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm leading-relaxed px-4">
        您的宝贝已进入备货流程，顺丰小哥将尽快为您送达。快去看看您的租赁记录吧！
      </p>

      <div className="w-full mt-12 space-y-4">
        <button 
          onClick={onGoRentals}
          className="w-full bg-primary text-slate-900 h-14 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">inventory_2</span>
          查看我的租赁
        </button>
        
        <button 
          onClick={onGoHome}
          className="w-full bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 h-14 rounded-2xl font-bold active:scale-95 transition-transform"
        >
          返回首页继续逛
        </button>
      </div>

      <div className="mt-12 opacity-30 flex items-center gap-2">
        <div className="h-px w-8 bg-slate-300"></div>
        <span className="text-[10px] font-black uppercase tracking-widest">ToyJoy Security</span>
        <div className="h-px w-8 bg-slate-300"></div>
      </div>
    </div>
  );
};

export default OrderSuccess;
