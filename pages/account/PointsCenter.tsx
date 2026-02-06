
import React, { useState } from 'react';

interface PointsCenterProps {
  onBack: () => void;
  points: number;
  setPoints: React.Dispatch<React.SetStateAction<number>>;
}

const REWARDS = [
  { id: 1, title: '¥5 无门槛租金券', cost: 500, icon: 'confirmation_number' },
  { id: 2, title: '¥20 满百减租券', cost: 1500, icon: 'local_activity' },
  { id: 3, title: '免单体验机会', cost: 5000, icon: 'celebration' }
];

const PointsCenter: React.FC<PointsCenterProps> = ({ onBack, points, setPoints }) => {
  const [hasCheckedIn, setHasCheckedIn] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [showRules, setShowRules] = useState(false);

  const showFeedback = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const handleCheckIn = () => {
    if (hasCheckedIn) {
      showFeedback('今日已经签到过了哦，明天再来吧！', 'error');
      return;
    }
    setPoints(prev => prev + 10);
    setHasCheckedIn(true);
    showFeedback('签到成功！积分 +10');
  };

  const handleExchange = (reward: typeof REWARDS[0]) => {
    if (points < reward.cost) {
      showFeedback('积分不足，快去参加活动赚取积分吧！', 'error');
      return;
    }
    setPoints(prev => prev - reward.cost);
    showFeedback(`兑换成功！${reward.title} 已放入您的优惠券包`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] animate-in zoom-in fade-in duration-300">
          <div className={`${toast.type === 'success' ? 'bg-slate-900/90' : 'bg-rose-500/90'} text-white px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-md text-sm font-bold flex flex-col items-center gap-2`}>
            <span className="material-symbols-outlined text-3xl">
              {toast.type === 'success' ? 'check_circle' : 'error'}
            </span>
            {toast.msg}
          </div>
        </div>
      )}

      {/* Rules Modal */}
      {showRules && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowRules(false)} />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-sm rounded-[32px] p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
            <h3 className="text-xl font-black mb-4">积分规则</h3>
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>1. 每日签到可获得 <span className="text-primary font-bold">10</span> 积分。</p>
              <p>2. 每完成一笔租赁订单，按实付金额 <span className="text-primary font-bold">1:1</span> 返还积分。</p>
              <p>3. 邀请新用户成功租赁，双方均可获得 <span className="text-primary font-bold">100</span> 积分。</p>
              <p>4. 积分可用于兑换租金券、免单券及周边好礼。</p>
            </div>
            <button 
              onClick={() => setShowRules(false)}
              className="w-full mt-8 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 h-12 rounded-xl font-bold"
            >
              我知道了
            </button>
          </div>
        </div>
      )}

      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white"><span className="material-symbols-outlined">arrow_back</span></button>
        <h2 className="flex-1 text-center font-bold">积分中心</h2>
        <button onClick={() => setShowRules(true)} className="text-sm font-bold text-primary">规则</button>
      </div>

      <div className="p-4">
        {/* Points Display */}
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl mb-6">
          <div className="relative z-10">
            <p className="text-sm opacity-80">我的总积分</p>
            <h3 className="text-5xl font-black mt-2 tabular-nums">{points.toLocaleString()}</h3>
            <div className="mt-6 flex gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md italic">即将到期 200</span>
            </div>
          </div>
          <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[160px] opacity-10 rotate-12">stars</span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button 
            onClick={handleCheckIn}
            className={`p-4 rounded-2xl border flex flex-col items-center gap-2 shadow-sm transition-all active:scale-95 ${
              hasCheckedIn 
                ? 'bg-slate-100 dark:bg-slate-800 border-transparent opacity-60' 
                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
            }`}
          >
            <span className={`material-symbols-outlined ${hasCheckedIn ? 'text-slate-400' : 'text-amber-500 animate-pulse'}`}>
              {hasCheckedIn ? 'task_alt' : 'event_available'}
            </span>
            <span className="text-sm font-bold">{hasCheckedIn ? '已签到' : '每日签到'}</span>
          </button>
          <button className="bg-white dark:bg-slate-900 p-4 rounded-2xl border dark:border-slate-800 flex flex-col items-center gap-2 shadow-sm active:bg-slate-50 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-rose-500">volunteer_activism</span>
            <span className="text-sm font-bold">邀请好友</span>
          </button>
        </div>

        {/* Reward Section */}
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-1 flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">redeem</span>
          积分兑换
        </h4>
        <div className="space-y-3">
          {REWARDS.map((r) => (
            <div key={r.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border dark:border-slate-800 flex items-center gap-4 shadow-sm group hover:border-primary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">{r.icon}</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900 dark:text-white">{r.title}</p>
                <div className="flex items-center gap-1 mt-0.5">
                   <span className="material-symbols-outlined text-xs text-slate-400">stars</span>
                   <p className={`text-xs font-bold ${points >= r.cost ? 'text-primary' : 'text-slate-400'}`}>消耗 {r.cost} 积分</p>
                </div>
              </div>
              <button 
                onClick={() => handleExchange(r)}
                className={`px-4 py-2 rounded-lg text-xs font-black transition-all active:scale-95 ${
                  points >= r.cost 
                    ? 'bg-primary text-slate-900 shadow-md' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                立即兑换
              </button>
            </div>
          ))}
        </div>

        {/* Point History Tip */}
        <div className="mt-10 py-6 text-center border-t border-dashed dark:border-slate-800">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">只显示最近 30 天的积分变动</p>
          <button className="mt-3 text-primary text-xs font-bold flex items-center gap-1 mx-auto">
            查看积分明细 <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PointsCenter;
