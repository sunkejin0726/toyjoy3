
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
  onLoginSuccess: (user: any, points: number) => void;
}

import { signInWithPhone, signUp } from '../services/userService';

const Welcome: React.FC<WelcomeProps> = ({ onStart, onLoginSuccess }) => {
  const [view, setView] = React.useState<'hero' | 'login' | 'register'>('hero');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  // Form states
  const [formData, setFormData] = React.useState({
    phone: '',
    password: '',
    name: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone || !formData.password) {
      setError('请输入手机号和密码');
      return;
    }
    setLoading(true);
    try {
      await signInWithPhone(formData.phone, formData.password);
      onLoginSuccess({ name: '快乐妈妈 Lily', avatar: '', phone: formData.phone, level: '普通用户' }, 200);
      onStart();
    } catch (err: any) {
      setError(err.message || '登录失败，请检查手机号和密码');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone || !formData.password || !formData.name) {
      setError('请填写完整信息');
      return;
    }
    setLoading(true);
    try {
      await signUp(formData.phone, formData.password, formData.name);
      onLoginSuccess({ name: formData.name, avatar: '', phone: formData.phone, level: '普通用户' }, 200);
      onStart();
    } catch (err: any) {
      setError(err.message || '注册失败，请稍后再试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen flex flex-col items-center justify-between bg-white dark:bg-slate-950 overflow-hidden">
      {/* Background Section with improved image and overlay */}
      <div className={`w-full ${view === 'hero' ? 'h-[60vh]' : 'h-[30vh]'} relative rounded-b-[48px] overflow-hidden shadow-2xl transition-all duration-500`}>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-pulse-slow"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=2075&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-950 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-black/5"></div>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-6 pb-12 w-full z-10 overflow-y-auto">
        {view === 'hero' ? (
          <>
            <div className="flex flex-col items-center gap-2 mb-6">
              <div className="size-12 rounded-2xl bg-primary flex items-center justify-center text-slate-900 shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-3xl font-bold">toys</span>
              </div>
              <h2 className="text-primary font-black tracking-[4px] text-xs uppercase">ToyJoy Premium</h2>
            </div>

            <h1 className="text-slate-900 dark:text-white tracking-tight text-[34px] font-black leading-[1.1] text-center mb-5">
              让童年更有趣<br /><span className="text-primary">让爱不闲置</span>
            </h1>

            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed text-center px-4 mb-10">
              精选全球大牌好物，32道工序严苛消毒<br />
              给宝宝最好的成长陪伴
            </p>

            <div className="flex gap-8 mb-12 justify-center w-full">
              {[
                { icon: 'sanitizer', label: '深层消毒' },
                { icon: 'verified', label: '正品采购' },
                { icon: 'eco', label: '环保共享' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="size-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-primary border border-slate-100 dark:border-slate-800">
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="w-full space-y-4">
              <button
                onClick={onStart}
                className="w-full flex items-center justify-center rounded-2xl h-16 px-6 bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all text-slate-900 text-lg font-black shadow-xl shadow-primary/20"
              >
                <span>立即开启探索</span>
                <span className="material-symbols-outlined ml-2 text-2xl">arrow_right_alt</span>
              </button>

              <div className="flex gap-4">
                <button
                  onClick={() => setView('login')}
                  className="flex-1 flex items-center justify-center rounded-2xl h-14 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold transition-all hover:bg-slate-200 dark:hover:bg-slate-800"
                >
                  登录
                </button>
                <button
                  onClick={() => setView('register')}
                  className="flex-1 flex items-center justify-center rounded-2xl h-14 border-2 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold transition-all hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  注册
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="w-full max-w-sm animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setView('hero')} className="size-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                {view === 'login' ? '欢迎回来' : '开启会员权益'}
              </h2>
            </div>

            <form onSubmit={view === 'login' ? handleLogin : handleRegister} className="space-y-4">
              {view === 'register' && (
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">昵称</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="请输入您的昵称"
                    className="w-full h-14 px-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white font-medium"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">手机号</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="请输入手机号"
                  className="w-full h-14 px-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white font-medium"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">密码</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="请输入密码"
                  className="w-full h-14 px-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white font-medium"
                  required
                />
              </div>

              {error && <p className="text-red-500 text-xs font-bold ml-1">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center rounded-2xl h-16 bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all text-slate-900 text-lg font-black shadow-xl shadow-primary/20 disabled:opacity-50 mt-4"
              >
                {loading ? <span className="size-6 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span> : (
                  <span>{view === 'login' ? '立即登录' : '立即注册'}</span>
                )}
              </button>

              <p className="text-center text-sm text-slate-400 mt-6">
                {view === 'login' ? '还没有账号？' : '已有账号？'}
                <button
                  type="button"
                  onClick={() => setView(view === 'login' ? 'register' : 'login')}
                  className="text-primary font-bold ml-1"
                >
                  {view === 'login' ? '立即注册' : '立即登录'}
                </button>
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Welcome;
