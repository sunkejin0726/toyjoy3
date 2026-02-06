
import React, { useState, useEffect } from 'react';
import { adminService, AdminToy } from '../services/adminService';

const Toys: React.FC = () => {
    const [toys, setToys] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingToy, setEditingToy] = useState<Partial<AdminToy> | null>(null);

    useEffect(() => {
        loadToys();
    }, []);

    const loadToys = async () => {
        try {
            setLoading(true);
            const data = await adminService.getToys();
            setToys(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingToy) return;
        try {
            await adminService.saveToy(editingToy as AdminToy);
            setShowModal(false);
            loadToys();
        } catch (err) {
            console.error(err);
            alert('保存失败，请检查数据格式');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('确定要删除这个玩具吗？')) return;
        try {
            await adminService.deleteToy(id);
            loadToys();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">玩具管理</h1>
                    <p className="text-slate-500 mt-1">管理租赁库中的所有玩具信息</p>
                </div>
                <button
                    onClick={() => { setEditingToy({ is_active: true }); setShowModal(true); }}
                    className="btn-primary flex items-center gap-2"
                >
                    <span className="material-symbols-outlined">add</span>
                    <span>录入新玩具</span>
                </button>
            </div>

            <div className="table-container">
                {loading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500">正在加载玩具库...</p>
                    </div>
                ) : (
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">基本信息</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">分类/年龄</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">租赁定价</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">状态</th>
                                <th className="px-6 py-4 font-bold text-slate-600 text-sm">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {toys.map((toy) => (
                                <tr key={toy.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={toy.image_url} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                                            <div>
                                                <p className="font-bold text-slate-800">{toy.name}</p>
                                                <p className="text-xs text-slate-500">{toy.brand}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className="px-2 py-1 bg-slate-100 rounded text-slate-600 mr-2">{toy.category}</span>
                                        <span className="text-slate-500">{toy.age_range}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <p className="font-bold text-slate-800">¥{toy.price_per_day} <span className="text-xs font-normal text-slate-400">/天</span></p>
                                        <p className="text-xs text-slate-500">押金: ¥{toy.deposit}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${toy.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {toy.is_active ? '上架中' : '已下架'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => { setEditingToy(toy); setShowModal(true); }} className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                                                <span className="material-symbols-outlined text-sm">edit</span>
                                            </button>
                                            <button onClick={() => handleDelete(toy.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                                                <span className="material-symbols-outlined text-sm">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white">
                            <h3 className="text-xl font-bold text-slate-800">{editingToy?.id ? '编辑玩具' : '录入新玩具'}</h3>
                            <button onClick={() => setShowModal(false)} className="material-symbols-outlined text-slate-400">close</button>
                        </div>
                        <form onSubmit={handleSave} className="p-6 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">名称</label>
                                    <input required value={editingToy?.name || ''} onChange={e => setEditingToy({ ...editingToy!, name: e.target.value })} className="input-field" placeholder="输入玩具名称" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">分类</label>
                                    <input required value={editingToy?.category || ''} onChange={e => setEditingToy({ ...editingToy!, category: e.target.value })} className="input-field" placeholder="例如：益智、积木" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">适用年龄</label>
                                    <input required value={editingToy?.age_range || ''} onChange={e => setEditingToy({ ...editingToy!, age_range: e.target.value })} className="input-field" placeholder="例如：3-6 岁" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">租赁单价 (元/天)</label>
                                    <input required type="number" value={editingToy?.price_per_day || 0} onChange={e => setEditingToy({ ...editingToy!, price_per_day: Number(e.target.value) })} className="input-field" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">押金 (元)</label>
                                    <input required type="number" value={editingToy?.deposit || 0} onChange={e => setEditingToy({ ...editingToy!, deposit: Number(e.target.value) })} className="input-field" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">品牌</label>
                                    <input value={editingToy?.brand || ''} onChange={e => setEditingToy({ ...editingToy!, brand: e.target.value })} className="input-field" placeholder="玩具品牌" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">图片 URL</label>
                                <input required value={editingToy?.image_url || ''} onChange={e => setEditingToy({ ...editingToy!, image_url: e.target.value })} className="input-field" placeholder="https://..." />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">描述信息</label>
                                <textarea rows={3} value={editingToy?.description || ''} onChange={e => setEditingToy({ ...editingToy!, description: e.target.value })} className="input-field" placeholder="详细介绍产品卖点..."></textarea>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 rounded-lg text-slate-500 font-bold hover:bg-slate-50">取消</button>
                                <button type="submit" className="btn-primary px-8">保存并提交</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Toys;
