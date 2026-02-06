
import React, { useState } from 'react';
import { CartItem } from '../types';

interface CartProps {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  onBack: () => void;
  onCheckout: (items: CartItem[]) => void;
}

const RENTAL_PERIOD_OPTIONS = ['7天', '15天', '1个月', '3个月'];

const Cart: React.FC<CartProps> = ({ cartItems, setCartItems, onBack, onCheckout }) => {
  const [editingPeriodId, setEditingPeriodId] = useState<string | null>(null);

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const updatePeriod = (id: string, period: string) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, rentalPeriod: period } : item
    ));
    setEditingPeriodId(null);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.pricePerDay * item.quantity), 0);
  const depositTotal = cartItems.reduce((acc, item) => acc + (item.deposit * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 5 : 0;
  const total = subtotal + depositTotal + shipping;

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-30 flex items-center bg-white dark:bg-slate-900 px-4 py-3 justify-between border-b dark:border-gray-800">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold flex-1 text-center font-display">租赁清单</h2>
        <button className="text-primary text-base font-bold">编辑</button>
      </div>

      <div className="flex-1 flex flex-col p-4 gap-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 opacity-50">
            <span className="material-symbols-outlined text-[80px] mb-4 text-slate-300">shopping_bag</span>
            <p className="text-lg font-medium">清单还是空的呢</p>
            <button onClick={onBack} className="mt-4 text-primary font-bold text-sm">去逛逛</button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border dark:border-gray-700/50">
                <div className="flex gap-4">
                  <div className="shrink-0 relative">
                    <div className="size-20 bg-cover bg-center rounded-lg shadow-inner" style={{ backgroundImage: `url(${item.imageUrl})` }}></div>
                    <div className="absolute -top-2 -left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">有货</div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <p className="text-slate-900 dark:text-white text-base font-bold line-clamp-1">{item.name}</p>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                          <span className="material-symbols-outlined text-xl">delete</span>
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mt-1 relative">
                        <button 
                          onClick={() => setEditingPeriodId(editingPeriodId === item.id ? null : item.id)}
                          className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs px-2 py-1 rounded font-bold border border-blue-100 dark:border-blue-800/50 hover:bg-blue-100 transition-colors"
                        >
                          {item.rentalPeriod}
                          <span className="material-symbols-outlined text-[14px]">expand_more</span>
                        </button>
                        <span className="text-slate-400 text-xs">押金: ¥{item.deposit}</span>

                        {/* Inline Dropdown for Period */}
                        {editingPeriodId === item.id && (
                          <div className="absolute top-full left-0 mt-1 w-32 bg-white dark:bg-slate-700 border dark:border-gray-600 rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                            {RENTAL_PERIOD_OPTIONS.map((opt) => (
                              <button
                                key={opt}
                                onClick={() => updatePeriod(item.id, opt)}
                                className={`w-full text-left px-3 py-2 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors ${
                                  item.rentalPeriod === opt ? 'text-primary' : 'text-slate-600 dark:text-slate-200'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-end justify-between mt-3">
                      <p className="text-slate-900 dark:text-white text-lg font-bold">¥{item.pricePerDay}<span className="text-sm font-normal text-gray-500">/天</span></p>
                      <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                        <button onClick={() => updateQty(item.id, -1)} className="flex h-7 w-7 items-center justify-center rounded-md bg-white dark:bg-slate-800 shadow-sm active:bg-slate-50">
                          <span className="material-symbols-outlined text-sm font-bold">remove</span>
                        </button>
                        <input className="w-9 p-0 text-center bg-transparent border-none text-sm font-bold focus:ring-0 text-slate-900 dark:text-white" readOnly type="number" value={item.quantity} />
                        <button onClick={() => updateQty(item.id, 1)} className="flex h-7 w-7 items-center justify-center rounded-md bg-white dark:bg-slate-800 shadow-sm active:bg-slate-50">
                          <span className="material-symbols-outlined text-sm font-bold">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {cartItems.length > 0 && (
          <>
            <div className="flex items-center gap-2 mt-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <span className="material-symbols-outlined text-xl">sell</span>
                </div>
                <input className="w-full bg-white dark:bg-slate-800 border-none text-sm rounded-xl py-3 pl-10 pr-4 focus:ring-1 focus:ring-primary shadow-sm" placeholder="优惠券码" />
              </div>
              <button className="bg-slate-900 dark:bg-slate-700 text-white text-sm font-bold py-3 px-6 rounded-xl transition-opacity active:opacity-80">使用</button>
            </div>

            <div className="mt-4 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border dark:border-gray-700/50">
              <h3 className="text-slate-900 dark:text-white text-xs font-black uppercase tracking-widest mb-4 border-b dark:border-gray-700 pb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-primary">receipt_long</span>
                订单摘要
              </h3>
              <div className="flex justify-between py-2">
                <p className="text-slate-400 text-sm">租金小计</p>
                <p className="text-slate-900 dark:text-white text-sm font-bold">¥{subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between py-2">
                <p className="text-slate-400 text-sm flex items-center gap-1">押金 <span className="text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded font-black border border-green-100">可退还</span></p>
                <p className="text-slate-900 dark:text-white text-sm font-bold">¥{depositTotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between py-2">
                <p className="text-slate-400 text-sm">运费</p>
                <p className="text-slate-900 dark:text-white text-sm font-bold">¥{shipping.toFixed(2)}</p>
              </div>
              <div className="flex justify-between py-2 border-t dark:border-gray-700 mt-4 pt-4">
                <p className="text-slate-900 dark:text-white text-base font-black">合计支付</p>
                <p className="text-primary text-2xl font-black">¥{total.toFixed(2)}</p>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-400 text-center px-6 leading-relaxed mt-4 mb-4">
              继续操作即代表您同意我们的 <span className="underline">租赁服务协议</span>。押金将在归还后通过质检的 72 小时内按原路退还。
            </p>

            <div className="sticky bottom-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t dark:border-gray-800 p-4 pb-8 -mx-4 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
              <button 
                onClick={() => onCheckout(cartItems)}
                className="flex w-full items-center justify-center rounded-xl h-14 px-4 bg-primary hover:bg-primary-dark text-slate-900 text-lg font-black transition-all shadow-lg active:scale-[0.98]"
              >
                <span>确认租赁</span>
                <span className="material-symbols-outlined ml-2 text-2xl">arrow_forward</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
