
import React, { useState, useEffect } from 'react';
import { Address } from '../../types';
import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress as deleteAddressApi,
  setDefaultAddress
} from '../../services';

interface AddressBookProps {
  onBack: () => void;
}

const AddressBook: React.FC<AddressBookProps> = ({ onBack }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    detail: '',
    isDefault: false,
  });

  // 加载地址列表
  useEffect(() => {
    const loadAddresses = async () => {
      setIsLoading(true);
      try {
        const data = await getAddresses();
        setAddresses(data);
      } catch (error) {
        console.error('加载地址失败:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAddresses();
  }, []);

  const toggleDefault = async (id: string) => {
    try {
      await setDefaultAddress(id);
      setAddresses(prev => prev.map(addr => ({
        ...addr,
        isDefault: addr.id === id
      })));
    } catch (error) {
      console.error('设置默认地址失败:', error);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    if (confirm('确定要删除此地址吗？')) {
      try {
        await deleteAddressApi(id);
        setAddresses(prev => prev.filter(a => a.id !== id));
      } catch (error) {
        console.error('删除地址失败:', error);
      }
    }
  };

  const openAddForm = () => {
    setEditingAddress(null);
    setFormData({ name: '', phone: '', area: '', detail: '', isDefault: false });
    setShowForm(true);
  };

  const openEditForm = (addr: Address) => {
    setEditingAddress(addr);
    setFormData({
      name: addr.name,
      phone: addr.phone,
      area: addr.area,
      detail: addr.detail,
      isDefault: addr.isDefault,
    });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.phone || !formData.area || !formData.detail) {
      alert('请填写完整信息');
      return;
    }

    try {
      if (editingAddress) {
        // 编辑
        const updated = await updateAddress(editingAddress.id, formData);
        if (updated) {
          setAddresses(prev => prev.map(a => a.id === editingAddress.id ? updated : a));
        }
      } else {
        // 新增
        const newAddr = await addAddress(formData);
        if (newAddr) {
          setAddresses(prev => [newAddr, ...prev.map(a => formData.isDefault ? { ...a, isDefault: false } : a)]);
        }
      }
      setShowForm(false);
    } catch (error) {
      console.error('保存地址失败:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 p-4 flex items-center border-b dark:border-slate-800 shadow-sm">
        <button onClick={onBack} className="p-2 -ml-2"><span className="material-symbols-outlined">arrow_back</span></button>
        <h2 className="flex-1 text-center font-bold">地址管理</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="size-10 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : addresses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-50">
            <span className="material-symbols-outlined text-6xl mb-4">location_off</span>
            <p className="text-sm">暂无收货地址</p>
          </div>
        ) : (
          addresses.map(addr => (
            <div key={addr.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border dark:border-slate-800 shadow-sm relative group">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{addr.name}</span>
                    <span className="text-slate-500 font-medium">{addr.phone.slice(0, 3)}****{addr.phone.slice(-4)}</span>
                    {addr.isDefault && <span className="text-[10px] bg-primary/20 text-primary font-bold px-2 py-0.5 rounded">默认</span>}
                  </div>
                  <p className="text-sm text-slate-500 mt-2">{addr.area} {addr.detail}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t dark:border-slate-800 mt-4">
                <button
                  onClick={() => toggleDefault(addr.id)}
                  className="flex items-center gap-2 text-xs font-bold transition-colors"
                  style={{ color: addr.isDefault ? '#FAC638' : '#94a3b8' }}
                >
                  <span className="material-symbols-outlined text-sm">{addr.isDefault ? 'radio_button_checked' : 'radio_button_unchecked'}</span>
                  设为默认
                </button>
                <div className="flex gap-4">
                  <button
                    onClick={() => openEditForm(addr)}
                    className="text-slate-400 hover:text-primary transition-colors flex items-center gap-1 text-xs font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">edit</span> 编辑
                  </button>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1 text-xs font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span> 删除
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="fixed bottom-8 left-0 right-0 px-6 flex justify-center">
        <button
          onClick={openAddForm}
          className="w-full max-w-xs bg-primary text-slate-900 h-14 rounded-full font-bold shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">add</span>
          新增收货地址
        </button>
      </div>

      {/* 添加/编辑地址表单 */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={() => setShowForm(false)}>
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl p-6 animate-in slide-in-from-bottom duration-300"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">{editingAddress ? '编辑地址' : '新增地址'}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block">收货人姓名</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入姓名"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block">手机号码</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入手机号"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block">所在地区</label>
                <input
                  type="text"
                  value={formData.area}
                  onChange={e => setFormData(prev => ({ ...prev, area: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary"
                  placeholder="如：上海市浦东新区"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block">详细地址</label>
                <input
                  type="text"
                  value={formData.detail}
                  onChange={e => setFormData(prev => ({ ...prev, detail: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary"
                  placeholder="街道、楼栋、门牌号"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setFormData(prev => ({ ...prev, isDefault: !prev.isDefault }))}
                  className="flex items-center gap-2"
                >
                  <span className={`material-symbols-outlined ${formData.isDefault ? 'text-primary' : 'text-slate-400'}`}>
                    {formData.isDefault ? 'check_box' : 'check_box_outline_blank'}
                  </span>
                  <span className="text-sm font-medium">设为默认地址</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-primary text-slate-900 h-14 rounded-2xl font-bold mt-6 active:scale-95 transition-transform"
            >
              保存地址
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressBook;
