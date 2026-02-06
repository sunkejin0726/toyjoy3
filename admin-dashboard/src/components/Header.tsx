
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4 text-slate-600">
                <span className="material-symbols-outlined">menu</span>
                <h2 className="font-semibold text-slate-800">控制面板</h2>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="h-8 w-px bg-slate-200"></div>

                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-900">管理员 Admin</p>
                        <p className="text-xs text-slate-500">超级权限负责人</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
                        <span className="material-symbols-outlined text-slate-400">person</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
