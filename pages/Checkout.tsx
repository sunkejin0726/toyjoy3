
import React, { useState, useEffect } from 'react';
import { CartItem, Address } from '../types';
import { createOrder, getDefaultAddress, getAddresses, formatAddress } from '../services';

interface CheckoutProps {
  items: CartItem[];
  onBack: () => void;
  onOrderPlaced: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack, onOrderPlaced }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressPicker, setShowAddressPicker] = useState(false);
  const [isLoadingAddress, setIsLoadingAddress] = useState(true);

  // 加载地址
  useEffect(() => {
    const loadAddresses = async () => {
      setIsLoadingAddress(true);
      try {
        const defaultAddr = await getDefaultAddress();
        setSelectedAddress(defaultAddr);

        const allAddrs = await getAddresses();
        setAddresses(allAddrs);
      } catch (error) {
        console.error('加载地址失败:', error);
      } finally {
        setIsLoadingAddress(false);
      }
    };

    loadAddresses();
  }, []);

  // 计算租期天数
  const calculatePeriodDays = (period: string): number => {
    if (period.includes('周')) return parseInt(period) * 7;
    return parseInt(period) * 30 || 30;
  };

  const subtotal = items.reduce((acc, item) => {
    const days = calculatePeriodDays(item.rentalPeriod);
    return acc + (item.pricePerDay * days * item.quantity);
  }, 0);
  const depositTotal = items.reduce((acc, item) => acc + (item.deposit * item.quantity), 0);
  const shipping = items.length > 0 ? 5 : 0;
  const total = subtotal + depositTotal + shipping;

  const handleSubmit = async () => {
    if (!selectedAddress) {
      alert('请选择收货地址');
      return;
    }

    setIsSubmitting(true);
    try {
      await createOrder({
        items,
        shippingAddress: formatAddress(selectedAddress),
      });
      onOrderPlaced();
    } catch (error) {
      console.error('创建订单失败:', error);
      alert('下单失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b dark:border-slate-800 p-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold text-lg">确认订单</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-4">
        {/* Address Selection */}
        <div
          onClick={() => setShowAddressPicker(true)}
          className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border dark:border-slate-800 flex items-center gap-4 active:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">location_on</span>
          </div>
          {isLoadingAddress ? (
            <div className="flex-1">
              <div className="h-4 w-24 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-3 w-48 bg-slate-100 rounded animate-pulse mt-2"></div>
            </div>
          ) : selectedAddress ? (
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">{selectedAddress.name}</span>
                <span className="text-slate-500 text-xs">{selectedAddress.phone.slice(0, 3)}****{selectedAddress.phone.slice(-4)}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{selectedAddress.area} {selectedAddress.detail}</p>
            </div>
          ) : (
            <div className="flex-1">
              <p className="text-sm text-slate-400">请选择收货地址</p>
            </div>
          )}
          <span className="material-symbols-outlined text-slate-300">chevron_right</span>
        </div>

        {/* Order Items */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border dark:border-slate-800 space-y-4">
          <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">租赁商品</h4>
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="size-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded font-bold">
                    {item.rentalPeriod}
                  </span>
                  <span className="text-[10px] text-slate-400">x{item.quantity}</span>
                </div>
              </div>
              <div className="text-right flex flex-col justify-center">
                <p className="text-sm font-bold">¥{(item.pricePerDay * calculatePeriodDays(item.rentalPeriod)).toFixed(0)}</p>
                <p className="text-[10px] text-slate-400">/{item.rentalPeriod}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Price Detail */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <h4 className="text-sm font-black mb-4">费用清单</h4>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">租金小计</span>
              <span className="text-slate-900 dark:text-white font-bold">¥{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">押金合计 (可退)</span>
              <span className="text-slate-900 dark:text-white font-bold">¥{depositTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">运费</span>
              <span className="text-slate-900 dark:text-white font-bold">¥{shipping.toFixed(2)}</span>
            </div>
            <div className="h-px bg-slate-50 dark:bg-slate-800 my-2"></div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-black">合计支付</span>
              <span className="text-xl font-black text-primary">¥{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl flex gap-3">
          <span className="material-symbols-outlined text-amber-500 text-lg">info</span>
          <p className="text-[10px] text-amber-800 dark:text-amber-200 leading-relaxed font-medium">
            提示：为了您的权益，我们已开启押金保护计划。归还并质检通过后，押金将原路退回。
          </p>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 p-4 pb-8 border-t dark:border-slate-800 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">实付金额</span>
            <span className="text-2xl font-black text-primary">¥{total.toFixed(2)}</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !selectedAddress}
            className="flex-[2] bg-primary text-slate-900 h-14 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="size-5 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin"></div>
            ) : (
              <>
                <span className="material-symbols-outlined">verified</span>
                立即支付
              </>
            )}
          </button>
        </div>
      </div>

      {/* Address Picker Modal */}
      {showAddressPicker && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={() => setShowAddressPicker(false)}>
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto animate-in slide-in-from-bottom duration-300"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">选择收货地址</h3>
              <button onClick={() => setShowAddressPicker(false)} className="text-slate-400">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3">
              {addresses.length === 0 ? (
                <p className="text-center text-slate-400 py-8">暂无收货地址</p>
              ) : (
                addresses.map(addr => (
                  <div
                    key={addr.id}
                    onClick={() => {
                      setSelectedAddress(addr);
                      setShowAddressPicker(false);
                    }}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedAddress?.id === addr.id
                        ? 'border-primary bg-primary/5'
                        : 'border-slate-100 dark:border-slate-800 hover:border-slate-200'
                      }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">{addr.name}</span>
                      <span className="text-slate-500 text-sm">{addr.phone}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] bg-primary/20 text-primary font-bold px-2 py-0.5 rounded">默认</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500">{addr.area} {addr.detail}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
