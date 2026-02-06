
import React, { useState } from 'react';

interface FeedbackProps {
  onBack: () => void;
}

const FEEDBACK_TYPES = ['功能建议', '性能问题', '商品缺少', '配送投诉', '其他'];

const Feedback: React.FC<FeedbackProps> = ({ onBack }) => {
  const [selectedType, setSelectedType] = useState(FEEDBACK_TYPES[0]);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = () => {
    if (!content.trim()) return;
    setIsSubmitting(true);
    // 模拟 API 调用
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-950 p-6 text-center animate-in fade-in duration-500">
        <div className="size-20 rounded-full bg-green-500 flex items-center justify-center text-white mb-6 shadow-xl shadow-green-500/20">
          <span className="material-symbols-outlined text-4xl">check</span>
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">反馈已提交</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed">
          感谢您的宝贵建议！我们的团队会尽快评估并改进。
        </p>
        <button 
          onClick={onBack}
          className="w-full mt-10 bg-primary text-slate-900 h-14 rounded-2xl font-black active:scale-95 transition-transform"
        >
          返回
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="sticky top-0 z-20 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white"><span className="material-symbols-outlined">arrow_back</span></button>
        <h2 className="flex-1 text-center font-bold">意见反馈</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-6">
        <div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">反馈类型</h3>
          <div className="flex flex-wrap gap-2">
            {FEEDBACK_TYPES.map(type => (
              <button 
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  selectedType === type 
                    ? 'bg-primary border-primary text-slate-900 shadow-md' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">反馈内容</h3>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="请详细描述您遇到的问题或改进建议..."
            className="w-full bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-2xl p-4 text-sm h-40 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>

        <div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">添加图片 (可选)</h3>
          <div className="flex gap-3">
            <button className="size-20 bg-white dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-1 text-slate-400 active:scale-95 transition-transform">
              <span className="material-symbols-outlined">add_a_photo</span>
              <span className="text-[10px] font-bold">上传</span>
            </button>
          </div>
        </div>

        <button 
          onClick={handleSubmit}
          disabled={!content.trim() || isSubmitting}
          className={`w-full h-14 rounded-2xl font-black text-sm shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
            content.trim() && !isSubmitting 
              ? 'bg-primary text-slate-900' 
              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <div className="size-5 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin"></div>
          ) : (
            '提交反馈'
          )}
        </button>
      </div>
    </div>
  );
};

export default Feedback;
