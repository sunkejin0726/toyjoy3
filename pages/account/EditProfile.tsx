
import React, { useState } from 'react';
import { UserProfile } from '../../types';

interface EditProfileProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  onBack: () => void;
}

const EditProfile: React.FC<EditProfileProps> = ({ user, setUser, onBack }) => {
  const [name, setName] = useState(user.name);
  const [gender, setGender] = useState(user.gender);
  const [birthday, setBirthday] = useState(user.birthday);

  const handleSave = () => {
    setUser(prev => ({ ...prev, name, gender, birthday }));
    alert('保存成功！');
    onBack();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="sticky top-0 z-50 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center font-bold">编辑资料</h2>
        <button onClick={handleSave} className="text-primary font-bold text-sm">保存</button>
      </div>

      <div className="p-4 space-y-6">
        <div className="flex flex-col items-center py-6 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border dark:border-slate-800">
          <div className="relative group">
            <div 
              className="size-24 rounded-full bg-cover bg-center border-4 border-slate-50 dark:border-slate-800" 
              style={{ backgroundImage: `url("${user.avatar}")` }}
            ></div>
            <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <span className="material-symbols-outlined text-white">photo_camera</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-widest">点击更换头像</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-4 border-b dark:border-slate-800">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">昵称</label>
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-slate-900 dark:text-white"
            />
          </div>
          <div className="p-4 border-b dark:border-slate-800">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">性别</label>
            <div className="flex gap-4">
              {['男', '女', '保密'].map(g => (
                <button 
                  key={g}
                  onClick={() => setGender(g)}
                  className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${
                    gender === g ? 'bg-primary text-slate-900' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">生日</label>
            <input 
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-slate-900 dark:text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
