/**
 * 玩具服务模块
 * 处理玩具相关的所有数据库操作
 */

import { supabase, isSupabaseConfigured } from './supabaseClient';
import { MOCK_TOYS } from '../constants';
import { Toy, Review } from '../types';
import type { DbToy, DbReview } from './database.types';

/**
 * 将数据库玩具记录转换为前端 Toy 类型
 */
const mapDbToyToToy = (dbToy: DbToy, isFavorite: boolean = false, reviews: Review[] = []): Toy => ({
    id: dbToy.id,
    name: dbToy.name,
    ageRange: dbToy.age_range,
    pricePerDay: Number(dbToy.price_per_day),
    originalPrice: Number(dbToy.original_price) || Number(dbToy.price_per_day),
    deposit: Number(dbToy.deposit),
    rating: Number(dbToy.rating),
    reviews: dbToy.reviews_count,
    imageUrl: dbToy.image_url || '',
    category: dbToy.category,
    description: dbToy.description || '',
    brand: dbToy.brand || '',
    material: dbToy.material || '',
    partsCount: dbToy.parts_count || undefined,
    weight: dbToy.weight || undefined,
    isFavorite,
    recentReviews: reviews,
});

/**
 * 获取所有玩具
 */
export const getAllToys = async (userId?: string): Promise<Toy[]> => {
    if (!isSupabaseConfigured()) {
        console.log('使用 Mock 数据');
        return MOCK_TOYS;
    }

    try {
        const { data: toys, error } = await supabase
            .from('toys')
            .select('*')
            .eq('is_active', true)
            .order('created_at', { ascending: false });

        if (error) throw error;
        if (!toys) return MOCK_TOYS;

        // 如果有用户ID，获取收藏状态
        let favoriteIds: Set<string> = new Set();
        if (userId) {
            const { data: favorites } = await supabase
                .from('user_favorites')
                .select('toy_id')
                .eq('user_id', userId);

            if (favorites) {
                favoriteIds = new Set(favorites.map(f => f.toy_id));
            }
        }

        return toys.map(toy => mapDbToyToToy(toy, favoriteIds.has(toy.id)));
    } catch (error) {
        console.error('获取玩具列表失败:', error);
        return MOCK_TOYS;
    }
};

/**
 * 根据ID获取单个玩具
 */
export const getToyById = async (toyId: string, userId?: string): Promise<Toy | null> => {
    if (!isSupabaseConfigured()) {
        return MOCK_TOYS.find(t => t.id === toyId) || null;
    }

    try {
        const { data: toy, error } = await supabase
            .from('toys')
            .select('*')
            .eq('id', toyId)
            .single();

        if (error) throw error;
        if (!toy) return null;

        // 获取收藏状态
        let isFavorite = false;
        if (userId) {
            const { data: favorite } = await supabase
                .from('user_favorites')
                .select('id')
                .eq('user_id', userId)
                .eq('toy_id', toyId)
                .single();

            isFavorite = !!favorite;
        }

        // 获取评价
        const { data: reviewsData } = await supabase
            .from('reviews')
            .select(`
        *,
        users:user_id (name, avatar_url)
      `)
            .eq('toy_id', toyId)
            .order('created_at', { ascending: false })
            .limit(5);

        const reviews: Review[] = (reviewsData || []).map((r: any) => ({
            userName: r.users?.name || '匿名用户',
            avatar: r.users?.avatar_url || '',
            rating: r.rating,
            date: new Date(r.created_at).toISOString().split('T')[0],
            comment: r.comment || '',
            images: r.images || [],
        }));

        return mapDbToyToToy(toy, isFavorite, reviews);
    } catch (error) {
        console.error('获取玩具详情失败:', error);
        return MOCK_TOYS.find(t => t.id === toyId) || null;
    }
};

/**
 * 按分类筛选玩具
 */
export const getToysByCategory = async (category: string, userId?: string): Promise<Toy[]> => {
    if (!isSupabaseConfigured()) {
        return MOCK_TOYS.filter(t => t.category === category);
    }

    try {
        const { data: toys, error } = await supabase
            .from('toys')
            .select('*')
            .eq('category', category)
            .eq('is_active', true)
            .order('rating', { ascending: false });

        if (error) throw error;
        if (!toys) return MOCK_TOYS.filter(t => t.category === category);

        // 获取收藏状态
        let favoriteIds: Set<string> = new Set();
        if (userId) {
            const { data: favorites } = await supabase
                .from('user_favorites')
                .select('toy_id')
                .eq('user_id', userId);

            if (favorites) {
                favoriteIds = new Set(favorites.map(f => f.toy_id));
            }
        }

        return toys.map(toy => mapDbToyToToy(toy, favoriteIds.has(toy.id)));
    } catch (error) {
        console.error('按分类获取玩具失败:', error);
        return MOCK_TOYS.filter(t => t.category === category);
    }
};

/**
 * 搜索玩具
 */
export const searchToys = async (query: string, userId?: string): Promise<Toy[]> => {
    if (!isSupabaseConfigured()) {
        const lowerQuery = query.toLowerCase();
        return MOCK_TOYS.filter(t =>
            t.name.toLowerCase().includes(lowerQuery) ||
            t.brand.toLowerCase().includes(lowerQuery) ||
            t.category.toLowerCase().includes(lowerQuery) ||
            t.description.toLowerCase().includes(lowerQuery)
        );
    }

    try {
        const { data: toys, error } = await supabase
            .from('toys')
            .select('*')
            .eq('is_active', true)
            .or(`name.ilike.%${query}%,brand.ilike.%${query}%,category.ilike.%${query}%,description.ilike.%${query}%`)
            .order('rating', { ascending: false });

        if (error) throw error;
        if (!toys) return [];

        // 获取收藏状态
        let favoriteIds: Set<string> = new Set();
        if (userId) {
            const { data: favorites } = await supabase
                .from('user_favorites')
                .select('toy_id')
                .eq('user_id', userId);

            if (favorites) {
                favoriteIds = new Set(favorites.map(f => f.toy_id));
            }
        }

        return toys.map(toy => mapDbToyToToy(toy, favoriteIds.has(toy.id)));
    } catch (error) {
        console.error('搜索玩具失败:', error);
        return [];
    }
};

/**
 * 切换收藏状态
 */
export const toggleFavorite = async (userId: string, toyId: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 切换收藏状态');
        return true;
    }

    try {
        // 检查是否已收藏
        const { data: existing } = await supabase
            .from('user_favorites')
            .select('id')
            .eq('user_id', userId)
            .eq('toy_id', toyId)
            .single();

        if (existing) {
            // 取消收藏
            const { error } = await supabase
                .from('user_favorites')
                .delete()
                .eq('id', existing.id);

            if (error) throw error;
            return false; // 返回新的收藏状态
        } else {
            // 添加收藏
            const { error } = await supabase
                .from('user_favorites')
                .insert({ user_id: userId, toy_id: toyId });

            if (error) throw error;
            return true; // 返回新的收藏状态
        }
    } catch (error) {
        console.error('切换收藏失败:', error);
        throw error;
    }
};

/**
 * 获取用户收藏的玩具
 */
export const getFavoriteToys = async (userId: string): Promise<Toy[]> => {
    if (!isSupabaseConfigured()) {
        return MOCK_TOYS.filter(t => t.isFavorite);
    }

    try {
        const { data: favorites, error } = await supabase
            .from('user_favorites')
            .select(`
        toy_id,
        toys:toy_id (*)
      `)
            .eq('user_id', userId);

        if (error) throw error;
        if (!favorites) return [];

        return favorites
            .filter((f: any) => f.toys)
            .map((f: any) => mapDbToyToToy(f.toys, true));
    } catch (error) {
        console.error('获取收藏列表失败:', error);
        return [];
    }
};

export default {
    getAllToys,
    getToyById,
    getToysByCategory,
    searchToys,
    toggleFavorite,
    getFavoriteToys,
};
