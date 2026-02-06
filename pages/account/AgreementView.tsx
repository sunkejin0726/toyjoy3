
import React from 'react';

interface AgreementViewProps {
  type: 'service' | 'privacy';
  onBack: () => void;
}

const AgreementView: React.FC<AgreementViewProps> = ({ type, onBack }) => {
  const isService = type === 'service';
  
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">
      <div className="sticky top-0 z-50 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold">{isService ? '用户服务协议' : '隐私政策'}</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="prose dark:prose-invert max-w-none">
          <h3 className="text-lg font-black">{isService ? 'ToyJoy 平台服务协议' : 'ToyJoy 隐私保护政策'}</h3>
          <p className="text-slate-500 text-xs italic mt-2">最后更新日期：2023年10月01日</p>
          
          <div className="mt-8 space-y-6 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <h4 className="font-bold text-slate-900 dark:text-white">一、导言</h4>
            <p>欢迎您使用 ToyJoy（以下简称“本平台”）提供的玩具租赁及相关服务。本协议是您与本平台运营方之间关于使用服务所订立的法律协议...</p>
            
            <h4 className="font-bold text-slate-900 dark:text-white">二、服务说明</h4>
            <p>本平台通过互联网为您提供各类品牌玩具的在线租赁、物流派送、清洗消毒及相关增值服务。具体的服务内容以本平台实时展示的为准...</p>
            
            <h4 className="font-bold text-slate-900 dark:text-white">三、押金政策</h4>
            <p>租赁玩具时，您需要根据不同商品支付相应的押金。押金在玩具归还并通过质检后的 72 小时内原路退还至您的支付账户...</p>
            
            <h4 className="font-bold text-slate-900 dark:text-white">四、行为规范</h4>
            <p>在使用本平台服务过程中，您应当遵守法律法规，不得利用本平台进行任何非法活动，不得损坏玩具或恶意拖欠租金...</p>
            
            <p className="pt-10 text-center text-[10px] text-slate-400 uppercase tracking-widest font-black">
              ToyJoy Legal Department · 2023
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgreementView;
