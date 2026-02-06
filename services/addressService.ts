/**
 * 地址服务模块
 * 处理地址管理相关的所有数据库操作
 */

import { supabase, isSupabaseConfigured } from './supabaseClient';
import { Address } from '../types';
import type { DbAddress } from './database.types';

// Mock 地址数据
const MOCK_ADDRESSES: Address[] = [
    {
        id: '1',
        name: '快乐妈妈',
        phone: '13800000001',
        area: '上海市浦东新区',
        detail: '世纪大道100号',
        isDefault: true,
    },
    {
        id: '2',
        name: '爸爸',
        phone: '13900000002',
        area: '上海市静安区',
        detail: '南京西路1000号',
        isDefault: false,
    },
];

/**
 * 将数据库地址记录转换为前端 Address 类型
 */
const mapDbAddressToAddress = (dbAddress: DbAddress): Address => ({
    id: dbAddress.id,
    name: dbAddress.name,
    phone: dbAddress.phone,
    area: dbAddress.area,
    detail: dbAddress.detail,
    isDefault: dbAddress.is_default,
});

/**
 * 获取用户所有地址
 */
export const getAddresses = async (): Promise<Address[]> => {
    if (!isSupabaseConfigured()) {
        return MOCK_ADDRESSES;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from('addresses')
            .select('*')
            .eq('user_id', user.id)
            .order('is_default', { ascending: false })
            .order('created_at', { ascending: false });

        if (error) throw error;
        return (data || []).map(mapDbAddressToAddress);
    } catch (error) {
        console.error('获取地址列表失败:', error);
        return MOCK_ADDRESSES;
    }
};

/**
 * 获取默认地址
 */
export const getDefaultAddress = async (): Promise<Address | null> => {
    if (!isSupabaseConfigured()) {
        return MOCK_ADDRESSES.find(a => a.isDefault) || MOCK_ADDRESSES[0] || null;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return null;

        const { data, error } = await supabase
            .from('addresses')
            .select('*')
            .eq('user_id', user.id)
            .eq('is_default', true)
            .single();

        if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows

        if (data) {
            return mapDbAddressToAddress(data);
        }

        // 如果没有默认地址，返回第一个地址
        const { data: firstAddress } = await supabase
            .from('addresses')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

        return firstAddress ? mapDbAddressToAddress(firstAddress) : null;
    } catch (error) {
        console.error('获取默认地址失败:', error);
        return MOCK_ADDRESSES.find(a => a.isDefault) || null;
    }
};

/**
 * 添加新地址
 */
export const addAddress = async (address: Omit<Address, 'id'>): Promise<Address | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 添加地址', address);
        const newAddress: Address = {
            ...address,
            id: 'new-' + Date.now(),
        };
        return newAddress;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        // 如果设为默认，先取消其他默认地址
        if (address.isDefault) {
            await supabase
                .from('addresses')
                .update({ is_default: false })
                .eq('user_id', user.id);
        }

        const { data, error } = await supabase
            .from('addresses')
            .insert({
                user_id: user.id,
                name: address.name,
                phone: address.phone,
                area: address.area,
                detail: address.detail,
                is_default: address.isDefault,
            })
            .select()
            .single();

        if (error) throw error;
        return data ? mapDbAddressToAddress(data) : null;
    } catch (error) {
        console.error('添加地址失败:', error);
        throw error;
    }
};

/**
 * 更新地址
 */
export const updateAddress = async (
    id: string,
    updates: Partial<Omit<Address, 'id'>>
): Promise<Address | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 更新地址', { id, updates });
        const address = MOCK_ADDRESSES.find(a => a.id === id);
        return address ? { ...address, ...updates } : null;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        // 如果设为默认，先取消其他默认地址
        if (updates.isDefault) {
            await supabase
                .from('addresses')
                .update({ is_default: false })
                .eq('user_id', user.id)
                .neq('id', id);
        }

        const updateData: any = {};
        if (updates.name !== undefined) updateData.name = updates.name;
        if (updates.phone !== undefined) updateData.phone = updates.phone;
        if (updates.area !== undefined) updateData.area = updates.area;
        if (updates.detail !== undefined) updateData.detail = updates.detail;
        if (updates.isDefault !== undefined) updateData.is_default = updates.isDefault;

        const { data, error } = await supabase
            .from('addresses')
            .update(updateData)
            .eq('id', id)
            .eq('user_id', user.id)
            .select()
            .single();

        if (error) throw error;
        return data ? mapDbAddressToAddress(data) : null;
    } catch (error) {
        console.error('更新地址失败:', error);
        throw error;
    }
};

/**
 * 删除地址
 */
export const deleteAddress = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 删除地址', { id });
        return true;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        const { error } = await supabase
            .from('addresses')
            .delete()
            .eq('id', id)
            .eq('user_id', user.id);

        if (error) throw error;
        return true;
    } catch (error) {
        console.error('删除地址失败:', error);
        throw error;
    }
};

/**
 * 设置默认地址
 */
export const setDefaultAddress = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 设置默认地址', { id });
        return true;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        // 先取消所有默认
        await supabase
            .from('addresses')
            .update({ is_default: false })
            .eq('user_id', user.id);

        // 设置新的默认
        const { error } = await supabase
            .from('addresses')
            .update({ is_default: true })
            .eq('id', id)
            .eq('user_id', user.id);

        if (error) throw error;
        return true;
    } catch (error) {
        console.error('设置默认地址失败:', error);
        throw error;
    }
};

/**
 * 格式化地址为字符串
 */
export const formatAddress = (address: Address): string => {
    return `${address.area} ${address.detail} ${address.name} (${address.phone.slice(0, 3)}****${address.phone.slice(-4)})`;
};

export default {
    getAddresses,
    getDefaultAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    formatAddress,
};
