
import React from 'react';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: '概览', icon: 'dashboard' },
        { id: 'toys', label: '玩具管理', icon: 'toys' },
        { id: 'orders', label: '订单管理', icon: 'receipt_long' },
        { id: 'logistics', label: '物流管理', icon: 'local_shipping' },
        { id: 'finance', label: '财务结算', icon: 'payments' },
    ];

    return (
        <div className="w-64 bg-slate-900 text-slate-300 flex flex-col min-h-screen shadow-xl">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-slate-900">
                    <span className="material-symbols-outlined font-bold">rocket_launch</span>
                </div>
                <span className="text-xl font-bold text-white tracking-tight">ToyJoy <span className="text-xs font-normal text-slate-400">Admin</span></span>
            </div>

            <nav className="flex-1 px-4 py-6">
                <div className="space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id
                                    ? 'bg-primary text-slate-900 font-bold shadow-lg'
                                    : 'hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </nav>

            <div className="p-6 border-t border-slate-800">
                <div className="bg-slate-800/50 p-4 rounded-xl">
                    <p className="text-xs text-slate-500 mb-1">当前版本</p>
                    <p className="text-sm font-medium text-slate-300">v1.0.0 Stable</p>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
