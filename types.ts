
export interface Review {
  userName: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  images?: string[];
}

export interface Toy {
  id: string;
  name: string;
  ageRange: string;
  pricePerDay: number;
  originalPrice: number;
  deposit: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  category: string;
  description: string;
  brand: string;
  material: string;
  partsCount?: string;
  weight?: string;
  isFavorite?: boolean;
  recentReviews?: Review[];
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: string;
  phone: string;
  gender: string;
  birthday: string;
}

export interface CartItem extends Toy {
  quantity: number;
  rentalPeriod: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  area: string;
  detail: string;
  isDefault: boolean;
}

export enum RentalStatus {
  ACTIVE = 'ACTIVE',      // 进行中
  RETURNING = 'RETURNING', // 归还中
  COMPLETED = 'COMPLETED'  // 已完成
}

export interface RentalOrder {
  id: string;
  toy: Toy;
  startDate: string;
  endDate: string;
  status: RentalStatus;
  totalPrice: number;
  remainingDays?: number;
  orderTime: string;
  shippingAddress: string;
  logisticsNum?: string;
}

export enum AppScreen {
  WELCOME = 'WELCOME',
  HOME = 'HOME',
  SEARCH_RESULTS = 'SEARCH_RESULTS',
  CATEGORY = 'CATEGORY',
  DETAIL = 'DETAIL',
  CART = 'CART',
  PROFILE = 'PROFILE',
  AI_CHAT = 'AI_CHAT',
  DEPOSIT = 'DEPOSIT',
  POINTS = 'POINTS',
  ADDRESS = 'ADDRESS',
  SUPPORT = 'SUPPORT',
  FEEDBACK = 'FEEDBACK',
  LEAVE_REVIEW = 'LEAVE_REVIEW',
  RENTALS = 'RENTALS',
  RENTAL_DETAIL = 'RENTAL_DETAIL',
  RENEWAL = 'RENEWAL',
  CHECKOUT = 'CHECKOUT',
  ORDER_SUCCESS = 'ORDER_SUCCESS',
  MEMBERSHIP = 'MEMBERSHIP',
  SETTINGS = 'SETTINGS',
  EDIT_PROFILE = 'EDIT_PROFILE',
  ACCOUNT_SECURITY = 'ACCOUNT_SECURITY',
  AGREEMENTS = 'AGREEMENTS'
}
