
import React, { useState } from 'react';
import { Toy } from '../types';
import { createReview, addPoints } from '../services';

interface LeaveReviewProps {
  toy: Toy;
  onBack: () => void;
}

const LeaveReview: React.FC<LeaveReviewProps> = ({ toy, onBack }) => {
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsSubmitting(true);

    try {
      // 创建评价
      await createReview({
        toyId: toy.id,
        rating,
        comment: content,
      });

      // 奖励积分
      await addPoints(50, 'EARN', '评价奖励 - ' + toy.name);

      setIsSuccess(true);
    } catch (error) {
      console.error('提交评价失败:', error);
      alert('提交失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-950 p-6 text-center animate-in fade-in duration-500">
        <div className="size-20 rounded-full bg-green-500 flex items-center justify-center text-white mb-6 shadow-xl shadow-green-500/20">
          <span className="material-symbols-outlined text-4xl">thumb_up</span>
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">评价成功</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed">
          感谢您的分享！您的评价对其他妈妈非常有帮助。
        </p>
        <div className="mt-8 flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
          <span className="material-symbols-outlined text-primary text-sm">stars</span>
          <span className="text-primary text-xs font-bold">积分 +50 已到账</span>
        </div>
        <button
          onClick={onBack}
          className="w-full mt-12 bg-primary text-slate-900 h-14 rounded-2xl font-black active:scale-95 transition-transform"
        >
          返回
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <div className="sticky top-0 z-50 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold">评价宝贝</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
        {/* Product Summary */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 flex gap-4 shadow-sm border dark:border-slate-800">
          <div className="size-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
            <img src={toy.imageUrl} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{toy.name}</p>
            <p className="text-[10px] text-slate-400 mt-1">{toy.brand} · 官方消毒正品</p>
          </div>
        </div>

        {/* Rating Section */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800 flex flex-col items-center">
          <p className="text-sm font-bold text-slate-900 dark:text-white mb-4">您对宝贝还满意吗？</p>
          <div className="flex gap-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="active:scale-125 transition-transform"
              >
                <span className={`material-symbols-outlined text-4xl ${star <= rating ? 'text-primary fill-[1]' : 'text-slate-200'}`}>star</span>
              </button>
            ))}
          </div>
          <p className="text-[10px] mt-4 font-bold text-primary italic uppercase tracking-widest">
            {rating === 5 ? '超级棒' : rating === 4 ? '很不错' : rating === 3 ? '还可以' : rating === 2 ? '一般般' : '不满意'}
          </p>
        </div>

        {/* Text Area */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="宝贝好玩吗？宝宝喜欢吗？写下您的真实心得，帮助更多家长挑选..."
            className="w-full h-40 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary focus:bg-white transition-all text-slate-900 dark:text-white"
          />

          <div className="mt-6">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">添加图片/视频 (可选)</h4>
            <div className="flex flex-wrap gap-2">
              <button className="size-20 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-1 text-slate-400 active:scale-95 transition-transform">
                <span className="material-symbols-outlined">add_a_photo</span>
                <span className="text-[10px] font-bold">上传</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 pb-8 bg-white dark:bg-slate-900 border-t dark:border-slate-800">
        <button
          onClick={handleSubmit}
          disabled={!content.trim() || isSubmitting}
          className={`w-full h-14 rounded-2xl font-black shadow-lg transition-all flex items-center justify-center gap-2 ${content.trim() && !isSubmitting ? 'bg-primary text-slate-900 active:scale-95' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
        >
          {isSubmitting ? (
            <div className="size-5 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin"></div>
          ) : (
            '发表评价'
          )}
        </button>
      </div>
    </div>
  );
};

export default LeaveReview;
