import { Product, Order, Employee, Customer, Ingredient, SalesData, Testimonial, DashboardStats } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Signature Espresso', description: 'Rich, bold single-origin espresso with notes of dark chocolate', price: 85, category: 'espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400', available: true, seasonal: false, cost: 25, sku: 'ESP-001', tags: ['popular', 'hot'] },
  { id: '2', name: 'Caramel Cloud Latte', description: 'Silky steamed milk with house caramel and a cloud of foam', price: 145, category: 'latte', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', available: true, seasonal: false, cost: 45, sku: 'LAT-001', tags: ['bestseller', 'sweet'] },
  { id: '3', name: 'Nitro Cold Brew', description: 'Smooth nitrogen-infused cold brew, velvety with natural sweetness', price: 165, category: 'cold-brew', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400', available: true, seasonal: false, cost: 50, sku: 'CB-001', tags: ['cold', 'trending'] },
  { id: '4', name: 'Matcha Ceremonial Latte', description: 'Premium ceremonial grade matcha with oat milk', price: 155, category: 'latte', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400', available: true, seasonal: true, cost: 55, sku: 'LAT-002', tags: ['healthy', 'seasonal'] },
  { id: '5', name: 'Honey Oat Cappuccino', description: 'Velvety microfoam with local wildflower honey and oat milk', price: 135, category: 'espresso', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', available: true, seasonal: false, cost: 40, sku: 'CAP-001', tags: ['popular', 'hot'] },
  { id: '6', name: 'Jasmine Pearl Tea', description: 'Hand-rolled jasmine pearls steeped to perfection', price: 95, category: 'tea', image: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=400', available: true, seasonal: false, cost: 20, sku: 'TEA-001', tags: ['tea', 'floral'] },
  { id: '7', name: 'Butter Croissant', description: 'Flaky, golden croissant baked fresh every morning', price: 75, category: 'pastry', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', available: true, seasonal: false, cost: 25, sku: 'PST-001', tags: ['fresh', 'breakfast'] },
  { id: '8', name: 'Iced Brown Sugar Espresso', description: 'Cold espresso over ice with brown sugar oat milk', price: 150, category: 'cold-brew', image: 'https://www.rowdybrands.de/media/fb/30/26/1774526545/iced-brown-sugar-oat-milk-shaken-espresso.webp?ts=1774526571', available: true, seasonal: false, cost: 48, sku: 'ICE-001', tags: ['iced', 'trending'] },
  { id: '9', name: 'Pumpkin Spice Latte', description: 'Seasonal pumpkin spice with steamed milk and whipped cream', price: 160, category: 'latte', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', available: true, seasonal: true, cost: 52, sku: 'LAT-003', tags: ['seasonal', 'fall'] },
  { id: '10', name: 'Avocado Toast', description: 'Smashed avocado on sourdough with everything bagel seasoning', price: 185, category: 'sandwich', image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=400', available: true, seasonal: false, cost: 65, sku: 'SND-001', tags: ['healthy', 'food'] },
  { id: '11', name: 'Cold Brew Float', description: 'Cold brew topped with vanilla bean ice cream', price: 175, category: 'cold-brew', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400', available: true, seasonal: true, cost: 60, sku: 'CB-002', tags: ['dessert', 'cold'] },
  { id: '12', name: 'Branded Tumbler', description: 'Insulated stainless steel tumbler with coffee shop branding', price: 850, category: 'merchandise', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400', available: true, seasonal: false, cost: 350, sku: 'MER-001', tags: ['merchandise', 'gift'] },
];

export const MOCK_SALES_DATA: SalesData[] = [
  { date: 'Mon', revenue: 12400, orders: 87, avgOrderValue: 142 },
  { date: 'Tue', revenue: 15800, orders: 112, avgOrderValue: 141 },
  { date: 'Wed', revenue: 11200, orders: 78, avgOrderValue: 143 },
  { date: 'Thu', revenue: 18600, orders: 131, avgOrderValue: 142 },
  { date: 'Fri', revenue: 22400, orders: 158, avgOrderValue: 141 },
  { date: 'Sat', revenue: 28900, orders: 203, avgOrderValue: 142 },
  { date: 'Sun', revenue: 24100, orders: 170, avgOrderValue: 141 },
];

export const MONTHLY_DATA = [
  { month: 'Jan', revenue: 285000, orders: 1980 },
  { month: 'Feb', revenue: 312000, orders: 2180 },
  { month: 'Mar', revenue: 298000, orders: 2080 },
  { month: 'Apr', revenue: 342000, orders: 2380 },
  { month: 'May', revenue: 378000, orders: 2620 },
  { month: 'Jun', revenue: 395000, orders: 2750 },
  { month: 'Jul', revenue: 412000, orders: 2870 },
  { month: 'Aug', revenue: 445000, orders: 3100 },
  { month: 'Sep', revenue: 398000, orders: 2780 },
  { month: 'Oct', revenue: 425000, orders: 2960 },
  { month: 'Nov', revenue: 461000, orders: 3210 },
  { month: 'Dec', revenue: 528000, orders: 3680 },
];

export const MOCK_DASHBOARD_STATS: DashboardStats = {
  todaySales: 24500,
  todayOrders: 173,
  weeklyRevenue: 133400,
  monthlyRevenue: 528000,
  pendingOrders: 8,
  lowStockItems: 3,
};

export const MOCK_EMPLOYEES: Employee[] = [
  { id: '1', name: 'Maria Santos', email: 'maria@brew.com', role: 'manager', phone: '09171234567', hireDate: new Date('2022-03-15'), isActive: true, pin: '1234' },
  { id: '2', name: 'Juan dela Cruz', email: 'juan@brew.com', role: 'cashier', phone: '09181234567', hireDate: new Date('2023-01-10'), isActive: true, pin: '2345' },
  { id: '3', name: 'Ana Reyes', email: 'ana@brew.com', role: 'barista', phone: '09191234567', hireDate: new Date('2023-06-01'), isActive: true, pin: '3456' },
  { id: '4', name: 'Carlos Mendoza', email: 'carlos@brew.com', role: 'cashier', phone: '09201234567', hireDate: new Date('2024-02-14'), isActive: false, pin: '4567' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', name: 'Sofia Lim', email: 'sofia@email.com', phone: '09171112222', loyaltyPoints: 2450, membershipTier: 'gold', joinDate: new Date('2023-01-20'), totalSpent: 24500, visitCount: 127 },
  { id: '2', name: 'Marco Torres', email: 'marco@email.com', phone: '09182223333', loyaltyPoints: 850, membershipTier: 'silver', joinDate: new Date('2023-08-05'), totalSpent: 8500, visitCount: 42 },
  { id: '3', name: 'Ria Garcia', email: 'ria@email.com', phone: '09193334444', loyaltyPoints: 5200, membershipTier: 'platinum', joinDate: new Date('2022-05-12'), totalSpent: 52000, visitCount: 284 },
  { id: '4', name: 'Diego Cruz', email: 'diego@email.com', phone: '09204445555', loyaltyPoints: 320, membershipTier: 'bronze', joinDate: new Date('2024-01-15'), totalSpent: 3200, visitCount: 18 },
];

export const MOCK_INGREDIENTS: Ingredient[] = [
  { id: '1', name: 'Espresso Beans', unit: 'kg', currentStock: 8.5, minimumStock: 5, cost: 850, supplierId: '1', category: 'Coffee', lastRestocked: new Date('2024-12-20') },
  { id: '2', name: 'Whole Milk', unit: 'L', currentStock: 12, minimumStock: 10, cost: 65, supplierId: '2', category: 'Dairy', lastRestocked: new Date('2024-12-22') },
  { id: '3', name: 'Oat Milk', unit: 'L', currentStock: 3.5, minimumStock: 5, cost: 120, supplierId: '2', category: 'Non-Dairy', lastRestocked: new Date('2024-12-18') },
  { id: '4', name: 'Caramel Syrup', unit: 'L', currentStock: 2.2, minimumStock: 3, cost: 280, supplierId: '3', category: 'Syrups', lastRestocked: new Date('2024-12-15') },
  { id: '5', name: 'Vanilla Syrup', unit: 'L', currentStock: 4.5, minimumStock: 3, cost: 280, supplierId: '3', category: 'Syrups', lastRestocked: new Date('2024-12-19') },
  { id: '6', name: 'Matcha Powder', unit: 'kg', currentStock: 1.2, minimumStock: 1, cost: 1200, supplierId: '4', category: 'Tea', lastRestocked: new Date('2024-12-10') },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/100?img=1', rating: 5, comment: 'The best coffee I\'ve ever had! The Caramel Cloud Latte is absolutely divine. The atmosphere is cozy and the staff is incredibly friendly.', date: '2 days ago' },
  { id: '2', name: 'Michael Chen', avatar: 'https://i.pravatar.cc/100?img=3', rating: 5, comment: 'I\'m a daily regular and they never disappoint. The Nitro Cold Brew is my morning ritual. Highly recommend!', date: '1 week ago' },
  { id: '3', name: 'Emma Rodriguez', avatar: 'https://i.pravatar.cc/100?img=5', rating: 5, comment: 'Finally a coffee shop that gets matcha right! Their ceremonial grade matcha latte is a game changer. Premium quality at a fair price.', date: '3 days ago' },
  { id: '4', name: 'James Park', avatar: 'https://i.pravatar.cc/100?img=8', rating: 4, comment: 'Beautiful space, incredible drinks, and the croissants are to die for. This place has become my go-to workspace.', date: '5 days ago' },
  { id: '5', name: 'Olivia Martinez', avatar: 'https://i.pravatar.cc/100?img=9', rating: 5, comment: 'The loyalty program is fantastic — I\'ve earned so many free drinks! Staff knows my order by heart now. Love this place!', date: '1 week ago' },
];

export const CATEGORY_LABELS: Record<string, string> = {
  espresso: 'Espresso',
  latte: 'Lattes',
  'cold-brew': 'Cold Brew',
  tea: 'Tea',
  pastry: 'Pastries',
  sandwich: 'Food',
  merchandise: 'Merch',
};

export const PROMO_CODES = [
  { code: 'WELCOME10', discount: 10, type: 'percentage' as const, minOrder: 100 },
  { code: 'BREW50', discount: 50, type: 'fixed' as const, minOrder: 200 },
  { code: 'GOLD20', discount: 20, type: 'percentage' as const, minOrder: 150 },
];
