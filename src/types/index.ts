export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  available: boolean;
  seasonal: boolean;
  cost: number;
  sku: string;
  tags: string[];
}

export type ProductCategory =
  | 'espresso'
  | 'latte'
  | 'cold-brew'
  | 'tea'
  | 'pastry'
  | 'sandwich'
  | 'merchandise';

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
  addons?: Addon[];
}

export interface Addon {
  id: string;
  name: string;
  price: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  total: number;
  subtotal: number;
  tax: number;
  discount: number;
  serviceCharge: number;
  paymentMethod: PaymentMethod;
  customerName?: string;
  orderNotes?: string;
  promoCode?: string;
  createdAt: Date;
  updatedAt: Date;
  cashierId: string;
  tableNumber?: number;
  receiptNumber: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type PaymentMethod = 'cash' | 'card' | 'qr' | 'split';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: EmployeeRole;
  phone: string;
  avatar?: string;
  hireDate: Date;
  isActive: boolean;
  pin: string;
}

export type EmployeeRole = 'admin' | 'manager' | 'cashier' | 'barista';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  membershipTier: MembershipTier;
  joinDate: Date;
  totalSpent: number;
  visitCount: number;
  avatar?: string;
}

export type MembershipTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface Ingredient {
  id: string;
  name: string;
  unit: string;
  currentStock: number;
  minimumStock: number;
  cost: number;
  supplierId: string;
  category: string;
  lastRestocked: Date;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
}

export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
  avgOrderValue: number;
}

export interface DashboardStats {
  todaySales: number;
  todayOrders: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  pendingOrders: number;
  lowStockItems: number;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  minOrder: number;
  isActive: boolean;
  expiresAt: Date;
}
