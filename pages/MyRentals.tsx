
import React, { useState, useEffect } from 'react';
import { RentalOrder, RentalStatus, AppScreen } from '../types';
import { getOrders, requestReturn } from '../services';

interface MyRentalsProps {
  onBack: () => void;
  onSelectOrder: (order: RentalOrder) => void;
  onRenewOrder: (order: RentalOrder) => void;
  onNavigate: (screen: AppScreen, data?: any) => void;
  initialTab?: number;
}

const MyRentals: React.FC<MyRentalsProps> = ({ onBack, onSelectOrder, onRenewOrder, onNavigate, initialTab = 0 }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [toast, setToast] = useState<string | null>(null);
  const [orders, setOrders] = useState<RentalOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const tabs = ['当前租赁', '归还中', '历史记录'];
  const statuses = [RentalStatus.ACTIVE, RentalStatus.RETURNING, RentalStatus.COMPLETED];

  // 加载订单数据
  useEffect(() => {
    const loadOrders = async () => {
      setIsLoading(true);
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error('加载订单失败:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleRequestReturn = async (order: RentalOrder) => {
    try {
      await requestReturn(order.id);
      // 更新本地状态
      setOrders(prev => prev.map(o =>
        o.id === order.id ? { ...o, status: RentalStatus.RETURNING } : o
      ));
      showToast('已提交归还申请，请等待上门取件');
    } catch (error) {
      console.error('申请归还失败:', error);
      showToast('申请归还失败，请稍后重试');
    }
  };

  const filteredOrders = orders.filter(order => order.status === statuses[activeTab]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-slate-900/90 text-white px-6 py-3 rounded-full shadow-2xl backdrop-blur-md text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
            {toast}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b dark:border-slate-800">
        <div className="flex items-center p-4">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="flex-1 text-center font-bold text-lg">我的租赁</h2>
          <div className="w-10"></div>
        </div>

        {/* Tabs */}
        <div className="flex px-4">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex-1 py-3 text-sm font-bold transition-all relative ${activeTab === i ? 'text-primary' : 'text-slate-400'
                }`}
            >
              {tab}
              {activeTab === i && (
                <div className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-primary rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 p-4 space-y-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="size-10 border-3 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-sm text-slate-400">加载中...</p>
          </div>
        ) : filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <div
              key={order.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border dark:border-slate-800 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2 cursor-pointer active:bg-slate-50 dark:active:bg-slate-800 transition-colors"
              onClick={() => onSelectOrder(order)}
            >
              <div className="flex justify-between items-center border-b dark:border-slate-800 pb-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">单号: {order.id}</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${order.status === RentalStatus.ACTIVE ? 'bg-green-100 text-green-600' :
                    order.status === RentalStatus.RETURNING ? 'bg-amber-100 text-amber-600' :
                      'bg-slate-100 text-slate-500'
                  }`}>
                  {tabs[activeTab]}
                </span>
              </div>

              <div className="flex gap-4">
                <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden shrink-0">
                  <img src={order.toy.imageUrl} alt={order.toy.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white line-clamp-1">{order.toy.name}</h3>
                    <p className="text-[10px] text-slate-400 mt-1">{order.startDate} 至 {order.endDate}</p>
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-[10px] text-slate-400">实付租金</span>
                    <span className="text-sm font-black text-slate-900 dark:text-white">¥{order.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {order.status === RentalStatus.ACTIVE && order.remainingDays !== undefined && (
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[10px] font-bold text-slate-500">剩余天数</span>
                    <span className="text-[10px] font-black text-primary">{order.remainingDays} 天</span>
                  </div>
                  <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${Math.min(100, (order.remainingDays / 30) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="flex gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
                {order.status === RentalStatus.ACTIVE ? (
                  <>
                    <button
                      onClick={() => onRenewOrder(order)}
                      className="flex-1 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 active:bg-slate-100"
                    >
                      续租
                    </button>
                    <button
                      onClick={() => handleRequestReturn(order)}
                      className="flex-1 h-10 rounded-xl bg-primary text-slate-900 text-xs font-bold shadow-sm active:scale-95"
                    >
                      申请归还
                    </button>
                  </>
                ) : order.status === RentalStatus.RETURNING ? (
                  <button
                    onClick={() => showToast('物流当前位置：上海分拨中心')}
                    className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 active:bg-slate-100"
                  >
                    查看物流进度
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => onNavigate(AppScreen.LEAVE_REVIEW, order.toy)}
                      className="flex-1 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
                    >
                      评价商品
                    </button>
                    <button
                      onClick={() => onNavigate(AppScreen.HOME)}
                      className="flex-1 h-10 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold active:scale-95"
                    >
                      再次租赁
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <span className="material-symbols-outlined text-6xl mb-4">inbox</span>
            <p className="text-sm font-medium">暂无相关租赁记录</p>
          </div>
        )}
      </div>

      {/* Footer Support Tip */}
      <div className="p-8 text-center pb-24">
        <p className="text-[10px] text-slate-400">如有订单疑问，请联系 <button onClick={() => onNavigate(AppScreen.AI_CHAT)} className="text-primary font-bold">在线客服</button></p>
      </div>
    </div>
  );
};

export default MyRentals;
