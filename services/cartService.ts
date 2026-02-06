/**
 * 购物车服务模块
 * 处理购物车相关的所有数据库操作
 */

import { supabase, isSupabaseConfigured } from './supabaseClient';
import { CartItem, Toy } from '../types';
import { MOCK_TOYS } from '../constants';

/**
 * 将数据库购物车项转换为前端 CartItem 类型
 */
const mapDbCartItemToCartItem = (dbItem: any): CartItem => ({
    id: dbItem.toys?.id || dbItem.toy_id,
    name: dbItem.toys?.name || '',
    ageRange: dbItem.toys?.age_range || '',
    pricePerDay: Number(dbItem.toys?.price_per_day) || 0,
    originalPrice: Number(dbItem.toys?.original_price) || 0,
    deposit: Number(dbItem.toys?.deposit) || 0,
    rating: Number(dbItem.toys?.rating) || 0,
    reviews: dbItem.toys?.reviews_count || 0,
    imageUrl: dbItem.toys?.image_url || '',
    category: dbItem.toys?.category || '',
    description: dbItem.toys?.description || '',
    brand: dbItem.toys?.brand || '',
    material: dbItem.toys?.material || '',
    quantity: dbItem.quantity,
    rentalPeriod: dbItem.rental_period,
});

/**
 * 获取购物车商品
 */
export const getCartItems = async (): Promise<CartItem[]> => {
    if (!isSupabaseConfigured()) {
        return [];
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from('cart_items')
            .select(`
        *,
        toys:toy_id (*)
      `)
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return (data || []).map(mapDbCartItemToCartItem);
    } catch (error) {
        console.error('获取购物车失败:', error);
        return [];
    }
};

/**
 * 添加商品到购物车
 */
export const addToCart = async (
    toy: Toy,
    quantity: number = 1,
    rentalPeriod: string = '1个月'
): Promise<CartItem | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 添加到购物车', { toy: toy.name, quantity, rentalPeriod });
        return { ...toy, quantity, rentalPeriod };
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        // 检查是否已存在
        const { data: existing } = await supabase
            .from('cart_items')
            .select('id, quantity')
            .eq('user_id', user.id)
            .eq('toy_id', toy.id)
            .single();

        if (existing) {
            // 更新数量
            const { data, error } = await supabase
                .from('cart_items')
                .update({
                    quantity: existing.quantity + quantity,
                    rental_period: rentalPeriod,
                })
                .eq('id', existing.id)
                .select(`
          *,
          toys:toy_id (*)
        `)
                .single();

            if (error) throw error;
            return data ? mapDbCartItemToCartItem(data) : null;
        } else {
            // 新增
            const { data, error } = await supabase
                .from('cart_items')
                .insert({
                    user_id: user.id,
                    toy_id: toy.id,
                    quantity,
                    rental_period: rentalPeriod,
                })
                .select(`
          *,
          toys:toy_id (*)
        `)
                .single();

            if (error) throw error;
            return data ? mapDbCartItemToCartItem(data) : null;
        }
    } catch (error) {
        console.error('添加到购物车失败:', error);
        throw error;
    }
};

/**
 * 更新购物车商品数量
 */
export const updateCartItemQuantity = async (
    toyId: string,
    quantity: number
): Promise<CartItem | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 更新购物车数量', { toyId, quantity });
        return null;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        if (quantity <= 0) {
            // 删除商品
            await supabase
                .from('cart_items')
                .delete()
                .eq('user_id', user.id)
                .eq('toy_id', toyId);
            return null;
        }

        const { data, error } = await supabase
            .from('cart_items')
            .update({ quantity })
            .eq('user_id', user.id)
            .eq('toy_id', toyId)
            .select(`
        *,
        toys:toy_id (*)
      `)
            .single();

        if (error) throw error;
        return data ? mapDbCartItemToCartItem(data) : null;
    } catch (error) {
        console.error('更新购物车数量失败:', error);
        throw error;
    }
};

/**
 * 更新购物车商品租期
 */
export const updateCartItemPeriod = async (
    toyId: string,
    rentalPeriod: string
): Promise<CartItem | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 更新购物车租期', { toyId, rentalPeriod });
        return null;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        const { data, error } = await supabase
            .from('cart_items')
            .update({ rental_period: rentalPeriod })
            .eq('user_id', user.id)
            .eq('toy_id', toyId)
            .select(`
        *,
        toys:toy_id (*)
      `)
            .single();

        if (error) throw error;
        return data ? mapDbCartItemToCartItem(data) : null;
    } catch (error) {
        console.error('更新购物车租期失败:', error);
        throw error;
    }
};

/**
 * 从购物车移除商品
 */
export const removeFromCart = async (toyId: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 从购物车移除', { toyId });
        return true;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id)
            .eq('toy_id', toyId);

        if (error) throw error;
        return true;
    } catch (error) {
        console.error('从购物车移除失败:', error);
        throw error;
    }
};

/**
 * 清空购物车
 */
export const clearCart = async (): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 清空购物车');
        return true;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id);

        if (error) throw error;
        return true;
    } catch (error) {
        console.error('清空购物车失败:', error);
        throw error;
    }
};

/**
 * 获取购物车商品数量
 */
export const getCartCount = async (): Promise<number> => {
    if (!isSupabaseConfigured()) {
        return 0;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return 0;

        const { data, error } = await supabase
            .from('cart_items')
            .select('quantity')
            .eq('user_id', user.id);

        if (error) throw error;
        return (data || []).reduce((sum, item) => sum + item.quantity, 0);
    } catch (error) {
        console.error('获取购物车数量失败:', error);
        return 0;
    }
};

export default {
    getCartItems,
    addToCart,
    updateCartItemQuantity,
    updateCartItemPeriod,
    removeFromCart,
    clearCart,
    getCartCount,
};
