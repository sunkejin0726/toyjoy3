/**
 * 评价服务模块
 * 处理评价相关的所有数据库操作
 */

import { supabase, isSupabaseConfigured } from './supabaseClient';
import { Review, Toy } from '../types';

/**
 * 将数据库评价记录转换为前端 Review 类型
 */
const mapDbReviewToReview = (dbReview: any): Review => ({
    userName: dbReview.users?.name || '匿名用户',
    avatar: dbReview.users?.avatar_url || 'https://i.pravatar.cc/150?u=' + dbReview.id,
    rating: dbReview.rating,
    date: new Date(dbReview.created_at).toISOString().split('T')[0],
    comment: dbReview.comment || '',
    images: dbReview.images || [],
});

/**
 * 获取玩具评价列表
 */
export const getReviewsByToy = async (toyId: string, limit: number = 20): Promise<Review[]> => {
    if (!isSupabaseConfigured()) {
        // Mock 数据
        return [
            { userName: '萌萌哒', avatar: 'https://i.pravatar.cc/150?u=1', rating: 5, date: '2023-11-20', comment: '木头质感非常好，没有倒刺，宝宝很喜欢！' },
            { userName: '木木三', avatar: 'https://i.pravatar.cc/150?u=2', rating: 4, date: '2023-11-15', comment: '快递很快，消毒后的味道淡淡的，很安心。' },
        ];
    }

    try {
        const { data, error } = await supabase
            .from('reviews')
            .select(`
        *,
        users:user_id (name, avatar_url)
      `)
            .eq('toy_id', toyId)
            .order('created_at', { ascending: false })
            .limit(limit);

        if (error) throw error;
        return (data || []).map(mapDbReviewToReview);
    } catch (error) {
        console.error('获取评价列表失败:', error);
        return [];
    }
};

/**
 * 获取用户的评价
 */
export const getUserReviews = async (): Promise<(Review & { toyName: string; toyImage: string })[]> => {
    if (!isSupabaseConfigured()) {
        return [];
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from('reviews')
            .select(`
        *,
        toys:toy_id (name, image_url)
      `)
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return (data || []).map((r: any) => ({
            ...mapDbReviewToReview({ ...r, users: { name: '我', avatar_url: '' } }),
            toyName: r.toys?.name || '',
            toyImage: r.toys?.image_url || '',
        }));
    } catch (error) {
        console.error('获取用户评价失败:', error);
        return [];
    }
};

/**
 * 创建评价
 */
export interface CreateReviewInput {
    toyId: string;
    orderId?: string;
    rating: number;
    comment: string;
    images?: string[];
}

export const createReview = async (input: CreateReviewInput): Promise<Review | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 创建评价', input);
        return {
            userName: '我',
            avatar: '',
            rating: input.rating,
            date: new Date().toISOString().split('T')[0],
            comment: input.comment,
            images: input.images,
        };
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        // 创建评价
        const { data, error } = await supabase
            .from('reviews')
            .insert({
                user_id: user.id,
                toy_id: input.toyId,
                order_id: input.orderId,
                rating: input.rating,
                comment: input.comment,
                images: input.images || [],
            })
            .select(`
        *,
        users:user_id (name, avatar_url)
      `)
            .single();

        if (error) throw error;

        // 更新玩具评分和评价数量
        await updateToyRating(input.toyId);

        return data ? mapDbReviewToReview(data) : null;
    } catch (error) {
        console.error('创建评价失败:', error);
        throw error;
    }
};

/**
 * 更新玩具评分（内部函数）
 */
const updateToyRating = async (toyId: string): Promise<void> => {
    try {
        // 计算平均评分
        const { data: reviews, error: reviewError } = await supabase
            .from('reviews')
            .select('rating')
            .eq('toy_id', toyId);

        if (reviewError) throw reviewError;
        if (!reviews || reviews.length === 0) return;

        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

        // 更新玩具
        const { error: updateError } = await supabase
            .from('toys')
            .update({
                rating: Math.round(avgRating * 10) / 10,
                reviews_count: reviews.length,
            })
            .eq('id', toyId);

        if (updateError) throw updateError;
    } catch (error) {
        console.error('更新玩具评分失败:', error);
    }
};

/**
 * 检查用户是否已评价某订单
 */
export const hasReviewedOrder = async (orderId: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        return false;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return false;

        const { data, error } = await supabase
            .from('reviews')
            .select('id')
            .eq('user_id', user.id)
            .eq('order_id', orderId)
            .single();

        if (error && error.code !== 'PGRST116') throw error;
        return !!data;
    } catch (error) {
        console.error('检查评价状态失败:', error);
        return false;
    }
};

/**
 * 获取评价统计
 */
export interface ReviewStats {
    totalReviews: number;
    averageRating: number;
    ratingDistribution: { [key: number]: number };
}

export const getReviewStats = async (toyId: string): Promise<ReviewStats> => {
    const defaultStats: ReviewStats = {
        totalReviews: 0,
        averageRating: 5.0,
        ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };

    if (!isSupabaseConfigured()) {
        return defaultStats;
    }

    try {
        const { data: reviews, error } = await supabase
            .from('reviews')
            .select('rating')
            .eq('toy_id', toyId);

        if (error) throw error;
        if (!reviews || reviews.length === 0) return defaultStats;

        const distribution: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        let sum = 0;

        reviews.forEach(r => {
            sum += r.rating;
            distribution[r.rating] = (distribution[r.rating] || 0) + 1;
        });

        return {
            totalReviews: reviews.length,
            averageRating: Math.round((sum / reviews.length) * 10) / 10,
            ratingDistribution: distribution,
        };
    } catch (error) {
        console.error('获取评价统计失败:', error);
        return defaultStats;
    }
};

export default {
    getReviewsByToy,
    getUserReviews,
    createReview,
    hasReviewedOrder,
    getReviewStats,
};
