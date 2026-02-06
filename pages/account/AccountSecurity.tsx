
import React from 'react';
import { UserProfile } from '../../types';

interface AccountSecurityProps {
  user: UserProfile;
  onBack: () => void;
}

const AccountSecurity: React.FC<AccountSecurityProps> = ({ user, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="sticky top-0 z-50 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold">账号与安全</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-6">
        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 mb-3">基础信息</h3>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4 border-b dark:border-slate-800">
              <span className="text-sm font-bold">手机号码</span>
              <span className="text-sm text-slate-400">{user.phone}</span>
            </div>
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <span className="text-sm font-bold">修改登录密码</span>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 mb-3">第三方账号绑定</h3>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4 border-b dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="size-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-lg">chat</span>
                </div>
                <span className="text-sm font-bold">微信</span>
              </div>
              <span className="text-xs text-green-500 font-bold">已绑定</span>
            </div>
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="size-8 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400">
                  <span className="material-symbols-outlined text-lg">alternate_email</span>
                </div>
                <span className="text-sm font-bold">电子邮箱</span>
              </div>
              <span className="text-xs text-slate-400">未绑定</span>
            </button>
          </div>
        </section>

        <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-2xl">
          <p className="text-[10px] text-slate-400 leading-relaxed italic">
            如果您发现账号有被盗风险，或者无法正常登录，请及时联系官方客服申请账号冻结。
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountSecurity;
