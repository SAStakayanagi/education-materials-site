// 教育機関の種類
export type InstitutionType = 'elementary' | 'junior-high' | 'high';

// 教材のタイプ
export type MaterialType = 'digital' | 'physical';

// 教科
export type Subject =
  | 'japanese'
  | 'math'
  | 'science'
  | 'social-studies'
  | 'english'
  | 'music'
  | 'art'
  | 'physical-education'
  | 'home-economics'
  | 'moral-education';

// 学年
export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

// 教材インターフェース
export interface Material {
  id: string;
  title: string;
  description: string;
  price: number;
  institutionType: InstitutionType;
  subject: Subject;
  grade: Grade[];
  materialType: MaterialType;
  imageUrl: string;
  publisher: string;
  isPopular?: boolean;
  isNew?: boolean;
  stock: number;
  rating?: number;
  reviewCount?: number;
}

// 教育機関インターフェース
export interface Institution {
  id: string;
  name: string;
  type: InstitutionType;
  prefecture: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  principalName: string;
  studentCount: number;
}

// カートアイテムインターフェース
export interface CartItem {
  material: Material;
  quantity: number;
}

// ユーザーインターフェース
export interface User {
  id: string;
  email: string;
  name: string;
  institutionId: string;
  role: 'admin' | 'teacher' | 'staff';
  createdAt: Date;
}

// 注文インターフェース
export interface Order {
  id: string;
  userId: string;
  institutionId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  orderedAt: Date;
  deliveredAt?: Date;
}

// 配送先情報インターフェース
export interface ShippingAddress {
  institutionName: string;
  recipientName: string;
  postalCode: string;
  prefecture: string;
  city: string;
  address: string;
  building?: string;
  phone: string;
}

// 支払い方法
export type PaymentMethod = 'credit-card' | 'bank-transfer' | 'invoice';

// フィルターオプション
export interface FilterOptions {
  institutionType?: InstitutionType;
  subject?: Subject;
  materialType?: MaterialType;
  minPrice?: number;
  maxPrice?: number;
  grade?: Grade;
  searchQuery?: string;
}

// ソートオプション
export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';
