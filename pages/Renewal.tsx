
import React, { useState } from 'react';
import { RentalOrder } from '../types';

interface RenewalProps {
  order: RentalOrder;
  onBack: () => void;
  onComplete: () => void;
}

const RENTAL_PERIODS = [
  { label: '7天', value: 7, discount: 1, desc: '短期体验' },
  { label: '15天', value: 15, discount: 0.95, desc: '深度探索' },
  { label: '30天', value: 30, discount: 0.9, desc: '超值推荐' },
  { label: '90天', value: 90, discount: 0.8, desc: '长期成长' },
];

const Renewal: React.FC<RenewalProps> = ({ order, onBack, onComplete }) => {
  const [selectedPeriod, setSelectedPeriod] = useState(RENTAL_PERIODS[2]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const calculateCost = () => {
    return (order.toy.pricePerDay * selectedPeriod.value * selectedPeriod.discount).toFixed(2);
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-950 p-6 text-center animate-in fade-in duration-500">
        <div className="size-24 rounded-full bg-green-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-green-500/20">
          <span className="material-symbols-outlined text-5xl">check</span>
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">续租成功！</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
          您的新租期已生效，到期时间已更新。
        </p>
        <div className="bg-slate-50 dark:bg-slate-900 w-full mt-8 p-4 rounded-2xl border dark:border-slate-800">
          <div className="flex justify-between py-2 border-b dark:border-slate-800">
            <span className="text-slate-400 text-xs">续租周期</span>
            <span className="text-slate-900 dark:text-white font-bold text-sm">{selectedPeriod.label}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-slate-400 text-xs">实付金额</span>
            <span className="text-primary font-black text-sm">¥{calculateCost()}</span>
          </div>
        </div>
        <button 
          onClick={onComplete}
          className="w-full mt-10 bg-primary text-slate-900 h-14 rounded-2xl font-black shadow-lg active:scale-95 transition-transform"
        >
          查看我的租赁
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b dark:border-slate-800 p-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold text-lg">申请续租</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-4">
        {/* Product Summary */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 shadow-sm border dark:border-slate-800 flex gap-4">
          <div className="size-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
            <img src={order.toy.imageUrl} alt={order.toy.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h4 className="font-bold text-slate-900 dark:text-white line-clamp-1">{order.toy.name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] text-slate-400">当前到期: {order.endDate}</span>
              <span className="text-[10px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded font-bold">待过期</span>
            </div>
          </div>
        </div>

        {/* Period Selection */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <h4 className="text-sm font-black mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-lg">calendar_month</span>
            延长租赁时长
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {RENTAL_PERIODS.map((period) => (
              <button 
                key={period.value}
                onClick={() => setSelectedPeriod(period)}
                className={`flex flex-col p-4 rounded-2xl border transition-all text-left relative ${
                  selectedPeriod.value === period.value 
                    ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                    : 'border-slate-100 dark:border-slate-800 bg-transparent'
                }`}
              >
                {selectedPeriod.value === period.value && (
                  <div className="absolute top-2 right-2 text-primary">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                  </div>
                )}
                <span className={`text-sm font-black ${selectedPeriod.value === period.value ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>
                  {period.label}
                </span>
                <span className="text-[10px] text-slate-400 mt-1">{period.desc}</span>
                {period.discount < 1 && (
                  <span className="absolute -top-2 -right-1 bg-rose-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-sm">
                    {Math.round(period.discount * 10)}折
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Fee Breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <h4 className="text-sm font-black mb-4">费用详情</h4>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">每日租金</span>
              <span className="text-slate-900 dark:text-white font-bold">¥{order.toy.pricePerDay.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">续租时长</span>
              <span className="text-slate-900 dark:text-white font-bold">{selectedPeriod.value} 天</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">周期折扣</span>
              <span className="text-green-500 font-bold">{selectedPeriod.discount < 1 ? `-${Math.round((1 - selectedPeriod.discount) * 100)}%` : '无折扣'}</span>
            </div>
            <div className="h-px bg-slate-50 dark:bg-slate-800 my-2"></div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-black">支付总额</span>
              <span className="text-xl font-black text-primary">¥{calculateCost()}</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-primary/10 rounded-2xl flex gap-3">
          <span className="material-symbols-outlined text-primary">info</span>
          <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            温馨提示：续租订单一旦支付成功，原有的归还日期将自动顺延。续租期间无需重新缴纳押金。
          </p>
        </div>
      </div>

      {/* Footer Payment Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 p-4 pb-8 border-t dark:border-slate-800 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">应付金额</span>
            <span className="text-2xl font-black text-primary">¥{calculateCost()}</span>
          </div>
          <button 
            onClick={handleConfirm}
            disabled={isProcessing}
            className="flex-[2] bg-primary text-slate-900 h-14 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="size-5 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin"></div>
            ) : (
              <>
                <span className="material-symbols-outlined">payments</span>
                立即支付
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Renewal;
