/**
 * 服务层统一导出
 * 方便其他模块引用
 */

// Supabase 客户端
export { supabase, isSupabaseConfigured, getSupabaseClient } from './supabaseClient';

// 各业务服务
export { default as toyService } from './toyService';
export { default as userService } from './userService';
export { default as orderService } from './orderService';
export { default as cartService } from './cartService';
export { default as addressService } from './addressService';
export { default as reviewService } from './reviewService';

// 类型导出
export type { Database, DbToy, DbUser, DbAddress, DbOrder, DbCartItem, DbReview, DbPointsTransaction } from './database.types';

// 导出具体函数（方便直接引用）
export {
    getAllToys,
    getToyById,
    getToysByCategory,
    searchToys,
    toggleFavorite,
    getFavoriteToys,
} from './toyService';

export {
    getCurrentUser,
    getCurrentUserId,
    updateProfile,
    getPoints,
    getPointsHistory,
    addPoints,
    signInWithPhone,
    signUp,
    signOut,
} from './userService';

export {
    getOrders,
    getOrderById,
    createOrder,
    updateOrderStatus,
    requestReturn,
    renewOrder,
} from './orderService';

export {
    getCartItems,
    addToCart,
    updateCartItemQuantity,
    updateCartItemPeriod,
    removeFromCart,
    clearCart,
    getCartCount,
} from './cartService';

export {
    getAddresses,
    getDefaultAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    formatAddress,
} from './addressService';

export {
    getReviewsByToy,
    getUserReviews,
    createReview,
    hasReviewedOrder,
    getReviewStats,
} from './reviewService';
