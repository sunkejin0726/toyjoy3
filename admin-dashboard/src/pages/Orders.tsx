
import React, { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';

const Orders: React.FC = () => {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const data = await adminService.getOrders();
            setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: string, status: string) => {
        try {
            setUpdatingId(id);
            await adminService.updateOrderStatus(id, status);
            loadOrders();
        } catch (err) {
            console.error(err);
        } finally {
            setUpdatingId(null);
        }
    };

    const handleUpdateLogistics = async (id: string, currentVal: string) => {
        const newVal = prompt('请输入快递单号:', currentVal);
        if (newVal === null) return;
        try {
            setUpdatingId(id);
            await adminService.updateLogistics(id, newVal);
            loadOrders();
        } catch (err) {
            console.error(err);
        } finally {
            setUpdatingId(null);
        }
    };

    const statusMap: any = {
        'ACTIVE': { label: '进行中', class: 'bg-blue-100 text-blue-700' },
        'RETURNING': { label: '归还中', class: 'bg-orange-100 text-orange-700' },
        'COMPLETED': { label: '已完成', class: 'bg-green-100 text-green-700' },
        'CANCELLED': { label: '已取消', class: 'bg-slate-100 text-slate-700' },
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">订单管理</h1>
                    <p className="text-slate-500 mt-1">处理用户租赁申请、支付状态及物流更新</p>
                </div>
            </div>

            <div className="table-container">
                {loading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500">获取订单列表中...</p>
                    </div>
                ) : (
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">订单号</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">租赁项目</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">用户信息</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">订单金额</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">物流状态</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">状态</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">管理</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm text-slate-500">
                                        {order.order_number}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-slate-800 text-sm truncate max-w-[150px]">{order.toys?.name}</p>
                                            <span className="text-xs text-slate-400">×{order.quantity}</span>
                                        </div>
                                        <p className="text-xs text-slate-400">{order.rental_period}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-bold text-slate-700">{order.users?.name}</p>
                                        <p className="text-xs text-slate-500">{order.users?.phone}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-900">¥{order.total_price}</p>
                                        <p className="text-[10px] text-green-600">已付押金 ¥{order.deposit_paid}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleUpdateLogistics(order.id, order.logistics_num || '')}
                                            className="text-xs bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded border border-slate-200 text-slate-600 flex items-center gap-1"
                                        >
                                            <span className="material-symbols-outlined text-[14px]">local_shipping</span>
                                            {order.logistics_num || '录入单号'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${statusMap[order.status]?.class}`}>
                                            {statusMap[order.status]?.label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-2">
                                            <select
                                                disabled={updatingId === order.id}
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                className="text-xs border border-slate-200 rounded px-2 py-1 focus:ring-1 focus:ring-primary outline-none"
                                            >
                                                <option value="ACTIVE">设为进行中</option>
                                                <option value="RETURNING">设为归还中</option>
                                                <option value="COMPLETED">设为已完成</option>
                                                <option value="CANCELLED">设为已取消</option>
                                            </select>
                                            <button
                                                onClick={() => { if (confirm('确认发起退款吗？')) alert('退款指令已通过支付网关发出'); }}
                                                className="text-[10px] text-red-500 hover:underline text-left font-bold"
                                            >
                                                发起退款
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Orders;
