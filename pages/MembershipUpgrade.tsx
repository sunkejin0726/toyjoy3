
import React, { useState } from 'react';

interface MembershipUpgradeProps {
  onBack: () => void;
  onComplete: () => void;
}

const MEMBERSHIP_PLANS = [
  { id: 'monthly', name: 'Joy 月卡', price: 29, originalPrice: 49, days: 30, tag: '灵活体验' },
  { id: 'quarterly', name: 'Joy 季卡', price: 79, originalPrice: 147, days: 90, tag: '深度探索' },
  { id: 'annual', name: 'Joy 年卡', price: 268, originalPrice: 588, days: 365, tag: '极致省钱', featured: true },
];

const BENEFITS = [
  { icon: 'local_shipping', title: '每月免运费', desc: '每月 2 次顺丰免费取送' },
  { icon: 'sanitizer', title: '尊享消毒费', desc: '免除每单 5 元的深度消毒费' },
  { icon: 'priority_high', title: '新品优先租', desc: '热门新款玩具提前 48 小时预订' },
  { icon: 'cake', title: '生日大礼包', desc: '宝宝生日当月赠送免单券' },
  { icon: 'stars', title: '双倍积分', desc: '租赁消费可获得 200% 积分返还' },
];

const MembershipUpgrade: React.FC<MembershipUpgradeProps> = ({ onBack, onComplete }) => {
  const [selectedPlan, setSelectedPlan] = useState(MEMBERSHIP_PLANS[2]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    // 模拟支付 API
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 p-6 text-center animate-in fade-in duration-500">
        <div className="size-24 rounded-full bg-primary flex items-center justify-center text-slate-900 mb-6 shadow-2xl shadow-primary/20 animate-in zoom-in duration-500">
          <span className="material-symbols-outlined text-5xl">workspace_premium</span>
        </div>
        
        <h2 className="text-3xl font-black text-white italic tracking-tighter">WELCOME TO JOY CLUB!</h2>
        <p className="text-slate-400 mt-4 text-sm leading-relaxed px-6">
          您已成功开启 <span className="text-primary font-bold">{selectedPlan.name}</span>。
          无限探索与欢乐的旅程正式开启！
        </p>

        <div className="w-full mt-12 space-y-4">
          <button 
            onClick={onComplete}
            className="w-full bg-primary text-slate-900 h-14 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-transform"
          >
            立即使用会员特权
          </button>
        </div>

        <div className="mt-16 opacity-30 flex items-center gap-2">
          <div className="h-px w-8 bg-slate-600"></div>
          <span className="text-[10px] text-white font-black uppercase tracking-widest">VIP Privilege Verified</span>
          <div className="h-px w-8 bg-slate-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-white pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-black italic tracking-widest uppercase">Joy Club</h2>
        <div className="w-10"></div>
      </div>

      {/* Hero Banner */}
      <div className="px-6 py-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 size-64 bg-primary/10 rounded-full blur-[80px]"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-black leading-tight italic">
            UPGRADE TO<br/>
            <span className="text-primary">PREMIUM</span>
          </h1>
          <p className="text-slate-400 text-sm mt-3 font-medium">加入会员，每年平均为宝宝节省 ¥2,400+</p>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="px-4 space-y-3">
        {MEMBERSHIP_PLANS.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelectedPlan(plan)}
            className={`w-full flex items-center gap-4 p-5 rounded-3xl border-2 transition-all relative overflow-hidden ${
              selectedPlan.id === plan.id 
                ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' 
                : 'border-white/10 bg-white/5'
            }`}
          >
            {plan.featured && (
              <div className="absolute top-0 right-0 bg-primary text-slate-900 text-[8px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-tighter">
                Best Value
              </div>
            )}
            <div className={`size-6 rounded-full border-2 flex items-center justify-center ${selectedPlan.id === plan.id ? 'border-primary bg-primary' : 'border-white/20'}`}>
              {selectedPlan.id === plan.id && <span className="material-symbols-outlined text-[14px] text-slate-900 font-black">check</span>}
            </div>
            <div className="flex-1 text-left">
              <p className="text-base font-bold">{plan.name}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{plan.tag}</p>
            </div>
            <div className="text-right">
              <div className="flex items-baseline gap-1">
                <span className="text-primary font-bold text-sm">¥</span>
                <span className="text-2xl font-black">{plan.price}</span>
              </div>
              <p className="text-[10px] text-slate-500 line-through">¥{plan.originalPrice}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Benefits List */}
      <div className="px-6 mt-10">
        <h3 className="text-sm font-black text-slate-500 uppercase tracking-[3px] mb-6">Member Benefits</h3>
        <div className="space-y-6">
          {BENEFITS.map((benefit, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="size-10 rounded-2xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">{benefit.icon}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-white">{benefit.title}</p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Seal */}
      <div className="mt-12 px-6 pb-10 flex flex-col items-center opacity-30">
        <span className="material-symbols-outlined text-4xl mb-2 text-primary">verified</span>
        <p className="text-[10px] uppercase font-black tracking-widest text-center">ToyJoy Secure & Verified Membership</p>
      </div>

      {/* Sticky Bottom Payment */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-950/90 backdrop-blur-xl border-t border-white/5 p-4 pb-8 shadow-2xl">
        <div className="max-w-md mx-auto flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">确认支付</span>
            <div className="flex items-baseline gap-1">
               <span className="text-primary font-black text-lg">¥</span>
               <span className="text-3xl font-black text-white">{selectedPlan.price}</span>
            </div>
          </div>
          <button 
            onClick={handlePay}
            disabled={isProcessing}
            className="flex-[2] bg-primary text-slate-900 h-14 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="size-5 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin"></div>
            ) : (
              <>
                <span className="material-symbols-outlined">payments</span>
                立即开通
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MembershipUpgrade;
