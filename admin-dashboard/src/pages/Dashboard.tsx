
import React, { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({
        totalToys: 0,
        activeRentals: 0,
        pendingReturns: 0,
        totalRevenue: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            setLoading(true);
            const [toys, orders] = await Promise.all([
                adminService.getToys(),
                adminService.getOrders()
            ]);

            const active = orders.filter((o: any) => o.status === 'ACTIVE').length;
            const returning = orders.filter((o: any) => o.status === 'RETURNING').length;
            const revenue = orders.reduce((acc: number, o: any) => acc + (o.total_price || 0), 0);

            setStats({
                totalToys: toys.length,
                activeRentals: active,
                pendingReturns: returning,
                totalRevenue: revenue
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const cards = [
        { label: '在线玩具总数', value: stats.totalToys, icon: 'inventory_2', color: 'bg-blue-500' },
        { label: '当前租出订单', value: stats.activeRentals, icon: 'shopping_cart', color: 'bg-green-500' },
        { label: '待处理归还', value: stats.pendingReturns, icon: 'assignment_return', color: 'bg-orange-500' },
        { label: '累计总营收 (元)', value: `¥${stats.totalRevenue}`, icon: 'payments', color: 'bg-primary' },
    ];

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">业务概览</h1>
                <p className="text-slate-500 mt-1">实时掌握 ToyJoy 玩具租赁平台的运营数据</p>
            </div>

            <div className="grid grid-cols-4 gap-6 mb-8">
                {cards.map((card, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5">
                        <div className={`w-14 h-14 ${card.color} text-white rounded-xl flex items-center justify-center`}>
                            <span className="material-symbols-outlined text-2xl">{card.icon}</span>
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-bold mb-1 uppercase tracking-wider">{card.label}</p>
                            <h3 className="text-2xl font-black text-slate-800 tracking-tight">{loading ? '...' : card.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-64 flex flex-col items-center justify-center text-slate-300">
                    <span className="material-symbols-outlined text-6xl mb-4 opacity-20">bar_chart</span>
                    <p className="font-bold text-slate-400">租赁趋势分析（开发中）</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-64 flex flex-col items-center justify-center text-slate-300">
                    <span className="material-symbols-outlined text-6xl mb-4 opacity-20">pie_chart</span>
                    <p className="font-bold text-slate-400">分类占比分布（开发中）</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
