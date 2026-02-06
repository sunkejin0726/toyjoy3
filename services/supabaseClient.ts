/**
 * Supabase 客户端配置
 * 用于连接 Supabase 后端服务
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

// 从环境变量获取 Supabase 配置
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 验证配置是否存在
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '⚠️ Supabase 配置缺失！请在 .env.local 文件中设置以下环境变量：\n' +
    '   VITE_SUPABASE_URL=your_supabase_project_url\n' +
    '   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key\n\n' +
    '应用将使用本地 Mock 数据运行。'
  );
}

// 创建 Supabase 客户端实例
export const supabase: SupabaseClient<Database> = createClient<Database>(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
);

// 检查是否已正确配置
export const isSupabaseConfigured = (): boolean => {
  return !!(supabaseUrl && supabaseAnonKey);
};

// 导出工具函数
export const getSupabaseClient = () => supabase;

export default supabase;
