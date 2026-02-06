/**
 * 数据库类型定义
 * 对应 Supabase 数据库表结构
 */

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string;
                    name: string;
                    avatar_url: string | null;
                    level: string;
                    phone: string | null;
                    gender: string | null;
                    birthday: string | null;
                    points: number;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    name?: string;
                    avatar_url?: string | null;
                    level?: string;
                    phone?: string | null;
                    gender?: string | null;
                    birthday?: string | null;
                    points?: number;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    avatar_url?: string | null;
                    level?: string;
                    phone?: string | null;
                    gender?: string | null;
                    birthday?: string | null;
                    points?: number;
                    updated_at?: string;
                };
            };
            toys: {
                Row: {
                    id: string;
                    name: string;
                    age_range: string;
                    price_per_day: number;
                    original_price: number | null;
                    deposit: number;
                    rating: number;
                    reviews_count: number;
                    image_url: string | null;
                    category: string;
                    description: string | null;
                    brand: string | null;
                    material: string | null;
                    parts_count: string | null;
                    weight: string | null;
                    is_active: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    age_range: string;
                    price_per_day: number;
                    original_price?: number | null;
                    deposit?: number;
                    rating?: number;
                    reviews_count?: number;
                    image_url?: string | null;
                    category: string;
                    description?: string | null;
                    brand?: string | null;
                    material?: string | null;
                    parts_count?: string | null;
                    weight?: string | null;
                    is_active?: boolean;
                };
                Update: {
                    name?: string;
                    age_range?: string;
                    price_per_day?: number;
                    original_price?: number | null;
                    deposit?: number;
                    rating?: number;
                    reviews_count?: number;
                    image_url?: string | null;
                    category?: string;
                    description?: string | null;
                    brand?: string | null;
                    material?: string | null;
                    parts_count?: string | null;
                    weight?: string | null;
                    is_active?: boolean;
                };
            };
            addresses: {
                Row: {
                    id: string;
                    user_id: string;
                    name: string;
                    phone: string;
                    area: string;
                    detail: string;
                    is_default: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    name: string;
                    phone: string;
                    area: string;
                    detail: string;
                    is_default?: boolean;
                };
                Update: {
                    name?: string;
                    phone?: string;
                    area?: string;
                    detail?: string;
                    is_default?: boolean;
                };
            };
            orders: {
                Row: {
                    id: string;
                    order_number: string;
                    user_id: string;
                    toy_id: string;
                    quantity: number;
                    rental_period: string;
                    start_date: string;
                    end_date: string;
                    status: 'ACTIVE' | 'RETURNING' | 'COMPLETED' | 'CANCELLED';
                    total_price: number;
                    deposit_paid: number;
                    shipping_address: string;
                    logistics_num: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    order_number?: string;
                    user_id: string;
                    toy_id: string;
                    quantity?: number;
                    rental_period: string;
                    start_date: string;
                    end_date: string;
                    status?: 'ACTIVE' | 'RETURNING' | 'COMPLETED' | 'CANCELLED';
                    total_price: number;
                    deposit_paid?: number;
                    shipping_address: string;
                    logistics_num?: string | null;
                };
                Update: {
                    quantity?: number;
                    rental_period?: string;
                    start_date?: string;
                    end_date?: string;
                    status?: 'ACTIVE' | 'RETURNING' | 'COMPLETED' | 'CANCELLED';
                    total_price?: number;
                    deposit_paid?: number;
                    shipping_address?: string;
                    logistics_num?: string | null;
                };
            };
            cart_items: {
                Row: {
                    id: string;
                    user_id: string;
                    toy_id: string;
                    quantity: number;
                    rental_period: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    toy_id: string;
                    quantity?: number;
                    rental_period?: string;
                };
                Update: {
                    quantity?: number;
                    rental_period?: string;
                };
            };
            reviews: {
                Row: {
                    id: string;
                    user_id: string;
                    toy_id: string;
                    order_id: string | null;
                    rating: number;
                    comment: string | null;
                    images: string[] | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    toy_id: string;
                    order_id?: string | null;
                    rating: number;
                    comment?: string | null;
                    images?: string[] | null;
                };
                Update: {
                    rating?: number;
                    comment?: string | null;
                    images?: string[] | null;
                };
            };
            points_transactions: {
                Row: {
                    id: string;
                    user_id: string;
                    amount: number;
                    type: 'EARN' | 'SPEND' | 'EXPIRE' | 'ADJUST';
                    description: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    amount: number;
                    type: 'EARN' | 'SPEND' | 'EXPIRE' | 'ADJUST';
                    description?: string | null;
                };
                Update: never;
            };
            user_favorites: {
                Row: {
                    id: string;
                    user_id: string;
                    toy_id: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    toy_id: string;
                };
                Update: never;
            };
        };
        Views: {};
        Functions: {
            generate_order_number: {
                Args: Record<string, never>;
                Returns: string;
            };
        };
        Enums: {};
    };
}

// 便捷类型别名
export type DbToy = Database['public']['Tables']['toys']['Row'];
export type DbUser = Database['public']['Tables']['users']['Row'];
export type DbAddress = Database['public']['Tables']['addresses']['Row'];
export type DbOrder = Database['public']['Tables']['orders']['Row'];
export type DbCartItem = Database['public']['Tables']['cart_items']['Row'];
export type DbReview = Database['public']['Tables']['reviews']['Row'];
export type DbPointsTransaction = Database['public']['Tables']['points_transactions']['Row'];
export type DbUserFavorite = Database['public']['Tables']['user_favorites']['Row'];
