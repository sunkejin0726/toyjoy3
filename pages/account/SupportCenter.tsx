
import React, { useState } from 'react';

interface SupportCenterProps {
  onBack: () => void;
  onChat: () => void;
}

const SupportCenter: React.FC<SupportCenterProps> = ({ onBack, onChat }) => {
  const [activeTab, setActiveTab] = useState<'faq' | 'guide' | 'safety'>('faq');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: '玩具坏了怎么办？', a: '如果是正常使用中的轻微磨损，我们通常不会收取额外费用。如果是严重的人为损坏，我们会根据维修价格从押金中扣除。' },
    { q: '归还玩具需要自己付运费吗？', a: '对于年费会员，我们提供每月两次的免运费上门取件服务。普通用户可以通过我们的合作物流申请顺丰到付归还。' },
    { q: '玩具消毒安全吗？', a: '每一件归还的玩具都会经过紫外线+臭氧+高温三重消毒处理，并塑封包装。您可以完全放心给宝宝使用。' }
  ];

  const guideSteps = [
    { title: '挑选宝贝', desc: '在首页或分类页选择心仪玩具', icon: 'search' },
    { title: '下单租赁', desc: '选择租赁周期，支付租金与押金', icon: 'shopping_cart' },
    { title: '极速送达', desc: '顺丰快递将在 24 小时内发出', icon: 'local_shipping' },
    { title: '归还退押', desc: '到期前申请归还，质检后退还押金', icon: 'assignment_return' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="sticky top-0 z-20 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white"><span className="material-symbols-outlined">arrow_back</span></button>
        <h2 className="flex-1 text-center font-bold">帮助中心</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-primary/10 p-6 flex flex-col items-center gap-4">
        <div className="flex gap-4">
          <button onClick={onChat} className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm border dark:border-slate-700 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-primary">smart_toy</span>
            <div className="text-left">
              <p className="text-xs font-bold">AI 客服</p>
              <p className="text-[10px] text-slate-400">7x24小时在线</p>
            </div>
          </button>
          <button className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm border dark:border-slate-700 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-indigo-500">headset_mic</span>
            <div className="text-left">
              <p className="text-xs font-bold">人工咨询</p>
              <p className="text-[10px] text-slate-400">9:00-21:00</p>
            </div>
          </button>
        </div>
      </div>

      {/* Internal Nav */}
      <div className="flex bg-white dark:bg-slate-900 border-b dark:border-slate-800">
        {[
          { id: 'faq', label: '常见问题' },
          { id: 'guide', label: '租借指南' },
          { id: 'safety', label: '安全保障' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 text-xs font-bold transition-all relative ${
              activeTab === tab.id ? 'text-primary' : 'text-slate-400'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-primary rounded-t-full"></div>}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-6">
        {activeTab === 'faq' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">help</span>
              热门问题
            </h4>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className="border-b dark:border-slate-800 last:border-none pb-4 last:pb-0">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex justify-between items-center text-left py-2 font-bold text-sm"
                  >
                    {f.q}
                    <span className={`material-symbols-outlined transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>expand_more</span>
                  </button>
                  {openFaq === i && (
                    <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed animate-in fade-in slide-in-from-top-1">
                      {f.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'guide' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
              <h4 className="font-bold mb-6">租借四步走</h4>
              <div className="space-y-8">
                {guideSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i < guideSteps.length - 1 && (
                      <div className="absolute left-6 top-10 w-px h-8 bg-slate-100 dark:bg-slate-800"></div>
                    )}
                    <div className="size-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined">{step.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{step.title}</p>
                      <p className="text-xs text-slate-400 mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'safety' && (
          <div className="space-y-4">
             <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border dark:border-slate-800">
              <h4 className="font-bold mb-4">我们的安全标准</h4>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: '医学级消毒', desc: '采用紫外线、臭氧、循环高温三重杀菌，确保无菌交付。', color: 'text-blue-500' },
                  { title: '100% 正品采购', desc: '所有玩具均采购自官方直营或授权渠道，符合 3C 安全标准。', color: 'text-green-500' },
                  { title: '环保包装', desc: '使用真空无菌密封袋包装，杜绝二次污染。', color: 'text-amber-500' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <span className={`material-symbols-outlined ${item.color}`}>verified</span>
                    <div>
                      <p className="text-sm font-bold">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        <div className="text-center opacity-30 py-8">
           <p className="text-[10px] font-black uppercase tracking-[5px]">ToyJoy Support Center</p>
        </div>
      </div>
    </div>
  );
};

export default SupportCenter;
