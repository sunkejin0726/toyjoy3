
import React from 'react';
import { RentalOrder, RentalStatus, AppScreen } from '../types';

interface RentalDetailProps {
  order: RentalOrder;
  onBack: () => void;
  onRenew: () => void;
  onNavigate: (screen: AppScreen, data?: any) => void;
}

const RentalDetail: React.FC<RentalDetailProps> = ({ order, onBack, onRenew, onNavigate }) => {
  const statusLabels = {
    [RentalStatus.ACTIVE]: '租借进行中',
    [RentalStatus.RETURNING]: '正在归还中',
    [RentalStatus.COMPLETED]: '租赁已结束'
  };

  const steps = [
    { label: '提交订单', time: order.orderTime, active: true },
    { label: '宝贝送达', time: order.startDate + ' 10:00', active: true },
    { label: '起租时间', time: order.startDate + ' 00:00', active: true },
    { label: '租赁到期', time: order.endDate + ' 23:59', active: order.status !== RentalStatus.ACTIVE },
    { label: '确认归还', time: order.status === RentalStatus.COMPLETED ? order.endDate : '--', active: order.status === RentalStatus.COMPLETED }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b dark:border-slate-800 p-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold text-lg">租赁详情</h2>
        <div className="w-10"></div>
      </div>

      {/* Status Header */}
      <div className="bg-primary p-8 flex flex-col items-center gap-2">
        <div className="bg-white/20 p-3 rounded-full">
          <span className="material-symbols-outlined text-slate-900 text-3xl">
            {order.status === RentalStatus.ACTIVE ? 'schedule' : order.status === RentalStatus.RETURNING ? 'local_shipping' : 'verified'}
          </span>
        </div>
        <h3 className="text-xl font-black text-slate-900">{statusLabels[order.status]}</h3>
        <p className="text-[10px] font-bold text-slate-900/60 tracking-wider">订单编号: {order.id}</p>
      </div>

      <div className="p-4 -mt-6 space-y-4">
        {/* Logistics / Timeline */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <h4 className="text-sm font-black mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-lg">track_changes</span>
            履约进度
          </h4>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4 relative">
                {i < steps.length - 1 && (
                  <div className={`absolute left-2.5 top-6 w-0.5 h-8 ${step.active && steps[i+1].active ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-800'}`}></div>
                )}
                <div className={`size-5 rounded-full z-10 border-4 border-white dark:border-slate-900 shadow-sm ${step.active ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`}></div>
                <div className="flex-1 -mt-1">
                  <p className={`text-sm font-bold ${step.active ? 'text-slate-900 dark:text-white' : 'text-slate-300 dark:text-slate-600'}`}>{step.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 shadow-sm border dark:border-slate-800 flex gap-4">
          <div className="size-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
            <img src={order.toy.imageUrl} alt={order.toy.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-between py-1">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white leading-tight">{order.toy.name}</h4>
              <p className="text-[10px] text-slate-400 mt-1">{order.toy.brand} · {order.toy.ageRange}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary text-lg font-black italic">¥{order.toy.pricePerDay}</span>
              <span className="text-[10px] text-slate-400">/天起</span>
            </div>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-slate-400 mt-0.5">location_on</span>
            <div>
              <h4 className="text-sm font-bold mb-1">配送信息</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{order.shippingAddress}</p>
              {order.logisticsNum && (
                <div className="mt-3 pt-3 border-t dark:border-slate-800 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">顺丰快递: {order.logisticsNum}</span>
                  <button className="text-[10px] text-primary font-black uppercase">复制</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Price Detail */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <h4 className="text-sm font-black mb-4">费用清单</h4>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">周期租金 (30天)</span>
              <span className="text-slate-900 dark:text-white font-bold">¥450.00</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">押金</span>
              <div className="flex items-center gap-1">
                <span className="text-[8px] bg-green-500/10 text-green-600 px-1 py-0.5 rounded font-black border border-green-500/20">可退还</span>
                <span className="text-slate-900 dark:text-white font-bold">¥{order.toy.deposit.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">运费保障</span>
              <span className="text-slate-900 dark:text-white font-bold">¥0.00</span>
            </div>
            <div className="h-px bg-slate-50 dark:bg-slate-800 my-2"></div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-black">合计实付</span>
              <span className="text-xl font-black text-primary">¥{(order.totalPrice + order.toy.deposit).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Support Link */}
        <div className="p-4 flex flex-col items-center gap-2">
          <p className="text-[10px] text-slate-400">遇到任何租赁问题？</p>
          <button 
            onClick={() => onNavigate(AppScreen.AI_CHAT)}
            className="flex items-center gap-2 bg-white dark:bg-slate-800 px-6 py-2 rounded-full border dark:border-slate-800 shadow-sm active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-sm text-primary">support_agent</span>
            <span className="text-xs font-bold">联系订单管家</span>
          </button>
        </div>
      </div>

      {/* Fixed Footer for Active Orders */}
      {order.status === RentalStatus.ACTIVE && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 p-4 pb-8 border-t dark:border-slate-800 shadow-lg">
          <div className="max-w-md mx-auto flex gap-3">
             <button onClick={() => alert('已提交归还申请')} className="flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-600 dark:text-slate-300">申请归还</button>
             <button onClick={onRenew} className="flex-[2] h-12 rounded-xl bg-primary text-slate-900 font-bold text-sm shadow-md active:scale-95 transition-transform">立即续租</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RentalDetail;
