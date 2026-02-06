
import { supabase } from './supabase';

export interface AdminToy {
    id?: string;
    name: string;
    category: string;
    age_range: string;
    price_per_day: number;
    original_price: number;
    deposit: number;
    brand: string;
    material: string;
    description: string;
    image_url: string;
    is_active: boolean;
}

export const adminService = {
    // Toy Management
    async getToys() {
        const { data, error } = await supabase
            .from('toys')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    },

    async saveToy(toy: AdminToy) {
        if (toy.id) {
            const { data, error } = await supabase
                .from('toys')
                .update(toy)
                .eq('id', toy.id)
                .select()
                .single();
            if (error) throw error;
            return data;
        } else {
            const { data, error } = await supabase
                .from('toys')
                .insert([toy])
                .select()
                .single();
            if (error) throw error;
            return data;
        }
    },

    async deleteToy(id: string) {
        const { error } = await supabase
            .from('toys')
            .delete()
            .eq('id', id);
        if (error) throw error;
    },

    // Order Management
    async getOrders() {
        const { data, error } = await supabase
            .from('orders')
            .select('*, toys(*), users(*)')
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    },

    async updateOrderStatus(id: string, status: string) {
        const { data, error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', id)
            .select()
            .single();
        if (error) throw error;
        return data;
    },

    async updateLogistics(id: string, logistics_num: string) {
        const { data, error } = await supabase
            .from('orders')
            .update({ logistics_num })
            .eq('id', id)
            .select()
            .single();
        if (error) throw error;
        return data;
    }
};
