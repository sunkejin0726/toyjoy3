/**
 * 订单服务模块
 * 处理订单相关的所有数据库操作
 */

import { supabase, isSupabaseConfigured } from './supabaseClient';
import { RentalOrder, RentalStatus, CartItem, Toy } from '../types';
import { MOCK_TOYS } from '../constants';
import type { DbOrder } from './database.types';

// Mock 订单数据
const MOCK_ORDERS: RentalOrder[] = [
    {
        id: 'ORD-882031',
        toy: MOCK_TOYS[0],
        startDate: '2023-11-10',
        endDate: '2023-12-10',
        status: RentalStatus.ACTIVE,
        totalPrice: 450.00,
        remainingDays: 12,
        orderTime: '2023-11-10 14:20',
        shippingAddress: '上海市浦东新区世纪大道100号 快乐妈妈 (138****0001)',
        logisticsNum: 'SF14283920112'
    },
    {
        id: 'ORD-771920',
        toy: MOCK_TOYS[1],
        startDate: '2023-10-01',
        endDate: '2023-11-01',
        status: RentalStatus.RETURNING,
        totalPrice: 120.00,
        orderTime: '2023-10-01 09:15',
        shippingAddress: '上海市浦东新区世纪大道100号 快乐妈妈 (138****0001)',
        logisticsNum: 'SF14283911022'
    },
    {
        id: 'ORD-660182',
        toy: MOCK_TOYS[2],
        startDate: '2023-09-01',
        endDate: '2023-10-01',
        status: RentalStatus.COMPLETED,
        totalPrice: 85.00,
        orderTime: '2023-09-01 18:40',
        shippingAddress: '上海市浦东新区世纪大道100号 快乐妈妈 (138****0001)'
    }
];

/**
 * 计算两个日期之间的天数
 */
const daysBetween = (date1: string, date2: string): number => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = d2.getTime() - d1.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * 将数据库订单转换为前端 RentalOrder 类型
 */
const mapDbOrderToRentalOrder = (dbOrder: any): RentalOrder => {
    const today = new Date().toISOString().split('T')[0];
    const remainingDays = dbOrder.status === 'ACTIVE'
        ? Math.max(0, daysBetween(today, dbOrder.end_date))
        : undefined;

    return {
        id: dbOrder.order_number,
        toy: dbOrder.toys ? {
            id: dbOrder.toys.id,
            name: dbOrder.toys.name,
            ageRange: dbOrder.toys.age_range,
            pricePerDay: Number(dbOrder.toys.price_per_day),
            originalPrice: Number(dbOrder.toys.original_price) || Number(dbOrder.toys.price_per_day),
            deposit: Number(dbOrder.toys.deposit),
            rating: Number(dbOrder.toys.rating),
            reviews: dbOrder.toys.reviews_count,
            imageUrl: dbOrder.toys.image_url || '',
            category: dbOrder.toys.category,
            description: dbOrder.toys.description || '',
            brand: dbOrder.toys.brand || '',
            material: dbOrder.toys.material || '',
        } : MOCK_TOYS[0],
        startDate: dbOrder.start_date,
        endDate: dbOrder.end_date,
        status: dbOrder.status as RentalStatus,
        totalPrice: Number(dbOrder.total_price),
        remainingDays,
        orderTime: new Date(dbOrder.created_at).toLocaleString('zh-CN'),
        shippingAddress: dbOrder.shipping_address,
        logisticsNum: dbOrder.logistics_num,
    };
};

/**
 * 生成订单号
 */
const generateOrderNumber = (): string => {
    return 'ORD-' + Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * 获取订单列表
 */
export const getOrders = async (status?: RentalStatus): Promise<RentalOrder[]> => {
    if (!isSupabaseConfigured()) {
        if (status) {
            return MOCK_ORDERS.filter(o => o.status === status);
        }
        return MOCK_ORDERS;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        let query = supabase
            .from('orders')
            .select(`
        *,
        toys:toy_id (*)
      `)
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (status) {
            query = query.eq('status', status);
        }

        const { data, error } = await query;

        if (error) throw error;
        return (data || []).map(mapDbOrderToRentalOrder);
    } catch (error) {
        console.error('获取订单列表失败:', error);
        return status ? MOCK_ORDERS.filter(o => o.status === status) : MOCK_ORDERS;
    }
};

/**
 * 根据ID获取订单详情
 */
export const getOrderById = async (orderNumber: string): Promise<RentalOrder | null> => {
    if (!isSupabaseConfigured()) {
        return MOCK_ORDERS.find(o => o.id === orderNumber) || null;
    }

    try {
        const { data, error } = await supabase
            .from('orders')
            .select(`
        *,
        toys:toy_id (*)
      `)
            .eq('order_number', orderNumber)
            .single();

        if (error) throw error;
        return data ? mapDbOrderToRentalOrder(data) : null;
    } catch (error) {
        console.error('获取订单详情失败:', error);
        return MOCK_ORDERS.find(o => o.id === orderNumber) || null;
    }
};

/**
 * 创建订单
 */
export interface CreateOrderInput {
    items: CartItem[];
    shippingAddress: string;
}

export const createOrder = async (input: CreateOrderInput): Promise<RentalOrder[]> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 创建订单', input);
        const mockOrders: RentalOrder[] = input.items.map((item, index) => ({
            id: generateOrderNumber(),
            toy: item,
            startDate: new Date().toISOString().split('T')[0],
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: RentalStatus.ACTIVE,
            totalPrice: item.pricePerDay * 30 * item.quantity,
            remainingDays: 30,
            orderTime: new Date().toLocaleString('zh-CN'),
            shippingAddress: input.shippingAddress,
        }));
        return mockOrders;
    }

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('用户未登录');

        const orders: RentalOrder[] = [];

        for (const item of input.items) {
            // 计算租期天数
            const periodDays = item.rentalPeriod.includes('周')
                ? parseInt(item.rentalPeriod) * 7
                : parseInt(item.rentalPeriod) * 30;

            const startDate = new Date();
            const endDate = new Date(startDate.getTime() + periodDays * 24 * 60 * 60 * 1000);
            const totalPrice = item.pricePerDay * periodDays * item.quantity;

            const orderNumber = generateOrderNumber();

            const { data, error } = await supabase
                .from('orders')
                .insert({
                    order_number: orderNumber,
                    user_id: user.id,
                    toy_id: item.id,
                    quantity: item.quantity,
                    rental_period: item.rentalPeriod,
                    start_date: startDate.toISOString().split('T')[0],
                    end_date: endDate.toISOString().split('T')[0],
                    status: 'ACTIVE',
                    total_price: totalPrice,
                    deposit_paid: item.deposit * item.quantity,
                    shipping_address: input.shippingAddress,
                })
                .select(`
          *,
          toys:toy_id (*)
        `)
                .single();

            if (error) throw error;
            if (data) {
                orders.push(mapDbOrderToRentalOrder(data));
            }
        }

        // 清空购物车
        await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id);

        return orders;
    } catch (error) {
        console.error('创建订单失败:', error);
        throw error;
    }
};

/**
 * 更新订单状态
 */
export const updateOrderStatus = async (
    orderNumber: string,
    status: RentalStatus
): Promise<RentalOrder | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 更新订单状态', { orderNumber, status });
        const order = MOCK_ORDERS.find(o => o.id === orderNumber);
        return order ? { ...order, status } : null;
    }

    try {
        const { data, error } = await supabase
            .from('orders')
            .update({ status })
            .eq('order_number', orderNumber)
            .select(`
        *,
        toys:toy_id (*)
      `)
            .single();

        if (error) throw error;
        return data ? mapDbOrderToRentalOrder(data) : null;
    } catch (error) {
        console.error('更新订单状态失败:', error);
        throw error;
    }
};

/**
 * 申请归还
 */
export const requestReturn = async (orderNumber: string): Promise<RentalOrder | null> => {
    return updateOrderStatus(orderNumber, RentalStatus.RETURNING);
};

/**
 * 订单续租
 */
export const renewOrder = async (
    orderNumber: string,
    additionalPeriod: string
): Promise<RentalOrder | null> => {
    if (!isSupabaseConfigured()) {
        console.log('Mock: 续租订单', { orderNumber, additionalPeriod });
        const order = MOCK_ORDERS.find(o => o.id === orderNumber);
        if (!order) return null;

        const additionalDays = additionalPeriod.includes('周')
            ? parseInt(additionalPeriod) * 7
            : parseInt(additionalPeriod) * 30;

        const newEndDate = new Date(order.endDate);
        newEndDate.setDate(newEndDate.getDate() + additionalDays);

        return {
            ...order,
            endDate: newEndDate.toISOString().split('T')[0],
            remainingDays: (order.remainingDays || 0) + additionalDays,
            totalPrice: order.totalPrice + order.toy.pricePerDay * additionalDays,
        };
    }

    try {
        // 获取当前订单
        const { data: currentOrder, error: fetchError } = await supabase
            .from('orders')
            .select(`
        *,
        toys:toy_id (*)
      `)
            .eq('order_number', orderNumber)
            .single();

        if (fetchError) throw fetchError;
        if (!currentOrder) throw new Error('订单不存在');

        // 计算新的结束日期
        const additionalDays = additionalPeriod.includes('周')
            ? parseInt(additionalPeriod) * 7
            : parseInt(additionalPeriod) * 30;

        const currentEndDate = new Date(currentOrder.end_date);
        currentEndDate.setDate(currentEndDate.getDate() + additionalDays);

        const additionalPrice = Number(currentOrder.toys.price_per_day) * additionalDays;

        // 更新订单
        const { data, error } = await supabase
            .from('orders')
            .update({
                end_date: currentEndDate.toISOString().split('T')[0],
                total_price: Number(currentOrder.total_price) + additionalPrice,
                rental_period: currentOrder.rental_period + ' + ' + additionalPeriod,
            })
            .eq('order_number', orderNumber)
            .select(`
        *,
        toys:toy_id (*)
      `)
            .single();

        if (error) throw error;
        return data ? mapDbOrderToRentalOrder(data) : null;
    } catch (error) {
        console.error('续租订单失败:', error);
        throw error;
    }
};

export default {
    getOrders,
    getOrderById,
    createOrder,
    updateOrderStatus,
    requestReturn,
    renewOrder,
};
