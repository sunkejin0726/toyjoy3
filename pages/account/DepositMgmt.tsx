
import React, { useState } from 'react';

interface DepositMgmtProps {
  onBack: () => void;
}

const DepositMgmt: React.FC<DepositMgmtProps> = ({ onBack }) => {
  const [isRefunding, setIsRefunding] = useState(false);
  const deposits = [
    { id: 'D001', toy: '木质小火车', amount: 100, status: '已冻结', date: '2023-10-15' },
    { id: 'D002', toy: '抱抱熊', amount: 50, status: '可退还', date: '2023-11-01' }
  ];

  const handleRefund = () => {
    setIsRefunding(true);
    setTimeout(() => {
      alert('退款申请已提交，预计1-3个工作日内原路退回。');
      setIsRefunding(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2"><span className="material-symbols-outlined">arrow_back</span></button>
        <h2 className="flex-1 text-center font-bold">押金管理</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-primary p-6 rounded-2xl text-slate-900 shadow-lg">
          <p className="text-sm font-medium opacity-80">当前账户押金 (元)</p>
          <h3 className="text-4xl font-black mt-2">150.00</h3>
          <div className="flex mt-6 gap-6">
            <div>
              <p className="text-[10px] opacity-70 uppercase tracking-wider">已冻结</p>
              <p className="font-bold">¥100.00</p>
            </div>
            <div className="w-px h-8 bg-black/10"></div>
            <div>
              <p className="text-[10px] opacity-70 uppercase tracking-wider">可退还</p>
              <p className="font-bold">¥50.00</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">押金明细</h4>
          {deposits.map(d => (
            <div key={d.id} className="bg-white dark:bg-slate-900 p-4 rounded-xl border dark:border-slate-800 flex justify-between items-center shadow-sm">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{d.toy}</p>
                <p className="text-xs text-slate-400 mt-0.5">{d.date} · 单号 {d.id}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">¥{d.amount}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${d.status === '可退还' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                  {d.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={handleRefund}
          disabled={isRefunding}
          className="w-full bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white h-14 rounded-xl font-bold shadow-xl active:scale-[0.98] transition-all disabled:opacity-50 mt-8"
        >
          {isRefunding ? '提交中...' : '申请退还全部可退押金'}
        </button>
      </div>
    </div>
  );
};

export default DepositMgmt;
