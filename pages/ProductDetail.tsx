
import React, { useState } from 'react';
import { Toy, CartItem } from '../types';

interface ProductDetailProps {
  toy: Toy;
  onBack: () => void;
  onAddToCart: (toy: Toy) => void;
  onRentNow: (cartItem: CartItem) => void;
  onToggleFavorite: () => void;
}

const RENTAL_PERIODS = [
  { label: '7天 (尝鲜)', value: '7天', days: 7, discount: 1, discountLabel: '无折扣' },
  { label: '15天 (深度体验)', value: '15天', days: 15, discount: 0.95, discountLabel: '95折' },
  { label: '1个月 (超值推荐)', value: '1个月', days: 30, discount: 0.9, discountLabel: '9折' },
  { label: '3个月 (成长陪伴)', value: '3个月', days: 90, discount: 0.8, discountLabel: '8折' },
];

const SHARE_CHANNELS = [
  { name: '微信好友', icon: 'chat', color: 'bg-green-500' },
  { name: '朋友圈', icon: 'camera', color: 'bg-green-600' },
  { name: '生成海报', icon: 'image', color: 'bg-amber-500' },
  { name: '复制链接', icon: 'link', color: 'bg-blue-500' },
  { name: '更多', icon: 'more_horiz', color: 'bg-slate-400' },
];

const ProductDetail: React.FC<ProductDetailProps> = ({ toy, onBack, onAddToCart, onRentNow, onToggleFavorite }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [showToast, setShowToast] = useState<{ msg: string; icon: string } | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState(RENTAL_PERIODS[2]); // 默认1个月

  const handleRentNow = () => {
    onRentNow({
      ...toy,
      quantity: 1,
      rentalPeriod: selectedPeriod.value
    });
  };

  const handleToggleFavorite = () => {
    onToggleFavorite();
    const newState = !toy.isFavorite;
    triggerToast(newState ? '已加入收藏夹' : '已从收藏夹移除', newState ? 'favorite' : 'heart_broken');
  };

  const triggerToast = (msg: string, icon: string) => {
    setShowToast({ msg, icon });
    setTimeout(() => setShowToast(null), 2000);
  };

  const handleShareAction = (name: string) => {
    if (name === '复制链接') {
      navigator.clipboard?.writeText(window.location.href);
      triggerToast('链接已复制到剪贴板', 'link');
    } else {
      alert(`已成功调用分享至：${name}`);
    }
    setIsShareOpen(false);
  };

  const calculateTotal = (period: typeof RENTAL_PERIODS[0]) => {
    return (toy.pricePerDay * period.days * period.discount).toFixed(1);
  };

  const calculateDaily = (period: typeof RENTAL_PERIODS[0]) => {
    return (toy.pricePerDay * period.discount).toFixed(1);
  };

  return (
    <div className="relative min-h-screen bg-background-light dark:bg-background-dark pb-32">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-slate-900/90 text-white px-6 py-3 rounded-full shadow-2xl backdrop-blur-md text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-lg">{showToast.icon}</span>
            {showToast.msg}
          </div>
        </div>
      )}

      {/* Share Sheet Overlay */}
      {isShareOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px] animate-in fade-in duration-300" 
            onClick={() => setIsShareOpen(false)} 
          />
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-t-[32px] p-6 pb-12 shadow-2xl animate-in slide-in-from-bottom duration-300 ease-out">
            <div className="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-6" />
            <h3 className="text-center font-bold text-slate-900 dark:text-white mb-8">分享宝贝给好友</h3>
            
            <div className="grid grid-cols-4 gap-y-6">
              {SHARE_CHANNELS.map((channel) => (
                <button 
                  key={channel.name}
                  onClick={() => handleShareAction(channel.name)}
                  className="flex flex-col items-center gap-2 group active:scale-90 transition-transform"
                >
                  <div className={`size-12 ${channel.color} rounded-full flex items-center justify-center text-white shadow-lg shadow-black/5`}>
                    <span className="material-symbols-outlined">{channel.icon}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{channel.name}</span>
                </button>
              ))}
            </div>

            <button 
              onClick={() => setIsShareOpen(false)}
              className="w-full mt-10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 rounded-2xl font-bold text-sm"
            >
              取消
            </button>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center p-4 pt-10 justify-between">
        <button 
          onClick={onBack}
          className="flex size-10 items-center justify-center rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md shadow-sm active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-[#0d141b] dark:text-white">arrow_back</span>
        </button>
        <div className="flex gap-2">
          <button 
            onClick={handleToggleFavorite}
            className={`flex size-10 items-center justify-center rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md shadow-sm active:scale-90 transition-transform ${toy.isFavorite ? 'text-rose-500' : 'text-[#0d141b] dark:text-white'}`}
          >
            <span className={`material-symbols-outlined ${toy.isFavorite ? 'fill-[1]' : ''}`}>favorite</span>
          </button>
          <button 
            onClick={() => setIsShareOpen(true)}
            className="flex size-10 items-center justify-center rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md shadow-sm active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined text-[#0d141b] dark:text-white">share</span>
          </button>
        </div>
      </div>

      {/* Image Slider Mockup */}
      <div className="w-full h-[400px] bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
        <img src={toy.imageUrl} alt={toy.name} className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="relative -mt-6 rounded-t-3xl bg-background-light dark:bg-background-dark pt-6 px-4 shadow-lg">
        <div className="flex flex-col gap-1 pb-4 border-b dark:border-gray-800">
          <div className="flex items-start justify-between">
            <h1 className="text-slate-900 dark:text-white text-[28px] font-bold">{toy.name}</h1>
            <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1">
              <span className="material-symbols-outlined text-primary text-sm">star</span>
              <span className="text-primary text-xs font-bold">{toy.rating}</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2 pt-2">
            <h2 className="text-primary text-2xl font-bold leading-tight tracking-[-0.015em]">¥{toy.pricePerDay}<span className="text-base font-normal text-gray-500">/天</span></h2>
            <span className="text-sm text-gray-400 line-through">¥{toy.originalPrice}/天</span>
            <span className="ml-auto rounded-lg bg-green-500/10 px-2 py-1 text-xs font-bold text-green-600">现货可租</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-3">
            <div className="flex items-center gap-2 rounded-lg bg-white dark:bg-slate-800 p-2 px-3 shadow-sm border border-gray-100 dark:border-gray-700">
              <span className="material-symbols-outlined text-gray-400 text-[20px]">payments</span>
              <p className="text-slate-900 dark:text-white text-sm font-medium">押金: ¥{toy.deposit}</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white dark:bg-slate-800 p-2 px-3 shadow-sm border border-gray-100 dark:border-gray-700">
              <span className="material-symbols-outlined text-gray-400 text-[20px]">child_care</span>
              <p className="text-slate-900 dark:text-white text-sm font-medium">适用年龄: {toy.ageRange}</p>
            </div>
          </div>
        </div>

        {/* Selection Section */}
        <div className="py-6 border-b dark:border-gray-800">
          <h3 className="text-slate-900 dark:text-white text-sm font-bold mb-3">选择租赁周期</h3>
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between bg-white dark:bg-slate-800 border dark:border-gray-700 rounded-xl px-4 py-3 shadow-sm hover:border-primary transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">calendar_today</span>
                <div className="text-left">
                  <p className="text-slate-900 dark:text-white text-sm font-bold">{selectedPeriod.label}</p>
                  <p className="text-xs text-green-500 font-medium">预估总租金: ¥{calculateTotal(selectedPeriod)}</p>
                </div>
              </div>
              <span className={`material-symbols-outlined transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border dark:border-gray-700 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                {RENTAL_PERIODS.map((period) => (
                  <button
                    key={period.value}
                    onClick={() => {
                      setSelectedPeriod(period);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border-b last:border-none dark:border-gray-700 ${
                      selectedPeriod.value === period.value ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className={`text-sm font-bold ${selectedPeriod.value === period.value ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>
                        {period.label}
                      </span>
                      <span className="text-[10px] text-slate-400">平均 ¥{calculateDaily(period)}/天 · 总租金 ¥{calculateTotal(period)}</span>
                    </div>
                    {selectedPeriod.value === period.value && (
                      <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing Standard Section */}
        <div className="py-6 border-b dark:border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-900 dark:text-white text-sm font-bold">费用标准</h3>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-bold">阶梯价格更划算</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {RENTAL_PERIODS.map((period) => (
              <div 
                key={period.value}
                className={`flex flex-col items-center p-2 rounded-xl border transition-all ${
                  selectedPeriod.value === period.value 
                    ? 'bg-primary/5 border-primary shadow-sm' 
                    : 'bg-white dark:bg-slate-800 border-gray-100 dark:border-gray-700'
                }`}
              >
                <span className={`text-[10px] font-black ${selectedPeriod.value === period.value ? 'text-primary' : 'text-slate-400'}`}>
                  {period.value}
                </span>
                <div className="flex items-baseline mt-1">
                  <span className="text-[8px] font-bold text-slate-400">¥</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{calculateDaily(period)}</span>
                </div>
                <span className={`text-[8px] mt-1 px-1 rounded font-bold ${
                  period.discount < 1 ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {period.discountLabel}
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 space-y-3">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">verified_user</span>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">押金说明</p>
                <p className="text-[10px] text-slate-500 leading-relaxed">押金 ¥{toy.deposit}，归还通过质检后 72 小时内全额原路退还。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">sanitizer</span>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">消毒及包装费</p>
                <p className="text-[10px] text-slate-500 leading-relaxed">包含三重消毒处理、密封真空包装。ToyJoy 会员免收消毒服务费。</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Intro */}
        <div className="py-6 border-b dark:border-gray-800">
          <h3 className="text-slate-900 dark:text-white text-lg font-bold pb-3">产品介绍</h3>
          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed text-justify">
            {toy.description}
          </p>
          <div className="py-4 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 text-xs mb-1">品牌</p>
              <p className="font-bold text-slate-900 dark:text-white">{toy.brand}</p>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 text-xs mb-1">材质</p>
              <p className="font-bold text-slate-900 dark:text-white">{toy.material}</p>
            </div>
          </div>
        </div>

        {/* User Reviews Section */}
        <div className="py-6 pb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-slate-900 dark:text-white text-lg font-bold">用户评价</h3>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-xs">{toy.reviews} 条评价</span>
              <span className="material-symbols-outlined text-slate-300 text-lg">chevron_right</span>
            </div>
          </div>

          {toy.recentReviews && toy.recentReviews.length > 0 ? (
            <div className="space-y-6">
              {toy.recentReviews.map((review, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full bg-cover bg-center shadow-sm" style={{ backgroundImage: `url(${review.avatar})` }}></div>
                      <div className="flex flex-col">
                        <span className="text-[11px] font-bold text-slate-900 dark:text-white">{review.userName}</span>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, idx) => (
                            <span key={idx} className={`material-symbols-outlined text-[10px] ${idx < review.rating ? 'text-primary' : 'text-slate-200'}`}>star</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400">{review.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {review.comment}
                  </p>
                  {review.images && (
                    <div className="flex gap-2 mt-1">
                      {review.images.map((img, imgIdx) => (
                        <div key={imgIdx} className="size-16 rounded-lg overflow-hidden border dark:border-slate-800">
                           <img src={img} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
              <span className="material-symbols-outlined text-slate-300 text-4xl">rate_review</span>
              <p className="text-xs text-slate-400 mt-2">暂无评价，快来抢首评吧</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-gray-800 p-4 pb-8 safe-area-pb shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex gap-3 max-lg mx-auto">
          <button 
            onClick={() => onAddToCart({ ...toy, rentalPeriod: selectedPeriod.value } as any)}
            className="flex-1 h-12 rounded-xl border border-gray-200 dark:border-gray-700 text-slate-900 dark:text-white font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            加入清单
          </button>
          <button 
            onClick={handleRentNow}
            className="flex-[2] h-12 rounded-xl bg-primary text-slate-900 font-bold shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            立即租赁
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
