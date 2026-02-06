/**
 * 用户服务模块
 * 处理用户相关的所有数据库操作
 */

import { supabase, isSupabaseConfigured } from './supabaseClient';
import { UserProfile } from '../types';
import type { DbUser, DbPointsTransaction } from './database.types';

// 默认用户（Mock 数据）
const DEFAULT_USER: UserProfile = {
    name: '快乐妈妈 Lily',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop',
    level: '黄金会员',
    phone: '138****0001',
    gender: '女',
    birthday: '1992-05-20',
};

/**
 * 将数据库用户记录转换为前端 UserProfile 类型
 */
const mapDbUserToProfile = (dbUser: DbUser): UserProfile => ({
    name: dbUser.name,
    avatar: dbUser.avatar_url || '',
    level: dbUser.level,
    phone: dbUser.phone ? `${dbUser.phone.slice(0, 3)}****${dbUser.phone.slice(-4)}` : '',
    gender: dbUser.gender || '',
    birthday: dbUser.birthday || '',
});

/**
 * 获取当前用户信息
 */
export const getCurrentUser = async (): Promise<{ user: UserProfile; points: number } | null> => {
    if (!isSupabaseConfigured()) {
        return { user: DEFAULT_USER, points: 1200 };
    }

    try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) return null;

        const { data: dbUser, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', authUser.id)
            .single();

        if (error) throw error;
        if (!dbUser) return null;

        return {
            user: mapDbUserToProfile(dbUser),
            points: dbUser.points,
        };
    } catch (error) {
        console.error('获取用户信息失败:', error);
        return { user: DEFAULT_USER, points: 1200 };
    }
};

/**
 * 获取当前用户 ID
 */
export const getCurrentUserId = async (): Promise<string | null> => {
    if (!isSupabaseConfigured()) {
        return 'mock-user-id';
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        return user?.id || null;
    } catch (error) {
        console.error('获取用户ID失败:', error);
        return null;
    }
};

/**
 * 更新用户资料
 */
export const updateProfile = async (updates: Partial<{
    name: string;
    avatar: string;
    gender: string;
    birthday: string;
}>): Promise<UserProfile | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 更新用户资料', updates);
        return { ...DEFAULT_USER, ...updates };
    }

    try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) throw new Error('用户未登录');

        const updateData: any = {};
        if (updates.name) updateData.name = updates.name;
        if (updates.avatar) updateData.avatar_url = updates.avatar;
        if (updates.gender) updateData.gender = updates.gender;
        if (updates.birthday) updateData.birthday = updates.birthday;

        const { data, error } = await supabase
            .from('users')
            .update(updateData)
            .eq('id', authUser.id)
            .select()
            .single();

        if (error) throw error;
        return data ? mapDbUserToProfile(data) : null;
    } catch (error) {
        console.error('更新用户资料失败:', error);
        throw error;
    }
};

/**
 * 获取用户积分
 */
export const getPoints = async (): Promise<number> => {
    if (!isSupabaseConfigured()) {
        return 1200;
    }

    try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) return 0;

        const { data, error } = await supabase
            .from('users')
            .select('points')
            .eq('id', authUser.id)
            .single();

        if (error) throw error;
        return data?.points || 0;
    } catch (error) {
        console.error('获取积分失败:', error);
        return 0;
    }
};

/**
 * 积分交易记录类型
 */
export interface PointsTransaction {
    id: string;
    amount: number;
    type: 'EARN' | 'SPEND' | 'EXPIRE' | 'ADJUST';
    description: string;
    createdAt: string;
}

/**
 * 获取积分交易记录
 */
export const getPointsHistory = async (): Promise<PointsTransaction[]> => {
    if (!isSupabaseConfigured()) {
        // Mock 数据
        return [
            { id: '1', amount: 50, type: 'EARN', description: '订单完成奖励', createdAt: '2023-11-20' },
            { id: '2', amount: -100, type: 'SPEND', description: '兑换优惠券', createdAt: '2023-11-15' },
            { id: '3', amount: 200, type: 'EARN', description: '新用户注册奖励', createdAt: '2023-11-01' },
        ];
    }

    try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) return [];

        const { data, error } = await supabase
            .from('points_transactions')
            .select('*')
            .eq('user_id', authUser.id)
            .order('created_at', { ascending: false })
            .limit(50);

        if (error) throw error;

        return (data || []).map((t: DbPointsTransaction) => ({
            id: t.id,
            amount: t.amount,
            type: t.type,
            description: t.description || '',
            createdAt: new Date(t.created_at).toISOString().split('T')[0],
        }));
    } catch (error) {
        console.error('获取积分记录失败:', error);
        return [];
    }
};

/**
 * 添加积分
 */
export const addPoints = async (
    amount: number,
    type: 'EARN' | 'SPEND' | 'EXPIRE' | 'ADJUST',
    description: string
): Promise<number> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 添加积分', { amount, type, description });
        return 1200 + amount;
    }

    try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) throw new Error('用户未登录');

        // 插入交易记录
        const { error: txError } = await supabase
            .from('points_transactions')
            .insert({
                user_id: authUser.id,
                amount,
                type,
                description,
            });

        if (txError) throw txError;

        // 更新用户积分
        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('points')
            .eq('id', authUser.id)
            .single();

        if (userError) throw userError;

        const newPoints = (userData?.points || 0) + amount;

        const { error: updateError } = await supabase
            .from('users')
            .update({ points: newPoints })
            .eq('id', authUser.id);

        if (updateError) throw updateError;

        return newPoints;
    } catch (error) {
        console.error('添加积分失败:', error);
        throw error;
    }
};

/**
 * 用户登录（使用手机号）
 */
export const signInWithPhone = async (phone: string, password: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 登录', { phone });
        return true;
    }

    try {
        const { error } = await supabase.auth.signInWithPassword({
            email: `${phone}@toyjoy.local`,
            password,
        });

        if (error) throw error;
        return true;
    } catch (error) {
        console.error('登录失败:', error);
        throw error;
    }
};

/**
 * 用户注册
 */
export const signUp = async (phone: string, password: string, name: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 注册', { phone, name });
        return true;
    }

    try {
        const { data, error } = await supabase.auth.signUp({
            email: `${phone}@toyjoy.local`,
            password,
            options: {
                data: { phone, name },
            },
        });

        if (error) throw error;

        // 创建用户记录
        if (data.user) {
            await supabase.from('users').insert({
                id: data.user.id,
                name,
                phone,
                points: 200, // 新用户奖励积分
            });

            // 记录积分
            await supabase.from('points_transactions').insert({
                user_id: data.user.id,
                amount: 200,
                type: 'EARN',
                description: '新用户注册奖励',
            });
        }

        return true;
    } catch (error) {
        console.error('注册失败:', error);
        throw error;
    }
};

/**
 * 用户登出
 */
export const signOut = async (): Promise<void> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 登出');
        return;
    }

    try {
        await supabase.auth.signOut();
    } catch (error) {
        console.error('登出失败:', error);
        throw error;
    }
};

export default {
    getCurrentUser,
    getCurrentUserId,
    updateProfile,
    getPoints,
    getPointsHistory,
    addPoints,
    signInWithPhone,
    signUp,
    signOut,
};
