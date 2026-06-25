import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Order, Product, OrderStatus } from '../types';

interface CartStore {
  items: CartItem[];
  customerName: string;
  orderNotes: string;
  promoCode: string;
  promoDiscount: number;
  paymentMethod: 'cash' | 'card' | 'qr' | 'split';
  tableNumber?: number;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCustomerName: (name: string) => void;
  setOrderNotes: (notes: string) => void;
  setPromoCode: (code: string, discount: number) => void;
  setPaymentMethod: (method: 'cash' | 'card' | 'qr' | 'split') => void;
  setTableNumber: (table: number) => void;
  getSubtotal: () => number;
  getTax: () => number;
  getServiceCharge: () => number;
  getTotal: () => number;
}

interface OrderStore {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrdersByStatus: (status: OrderStatus) => Order[];
}

interface UIStore {
  isDarkMode: boolean;
  sidebarOpen: boolean;
  toggleDarkMode: () => void;
  setSidebarOpen: (open: boolean) => void;
}

const TAX_RATE = 0.12;
const SERVICE_CHARGE_RATE = 0.05;

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  customerName: '',
  orderNotes: '',
  promoCode: '',
  promoDiscount: 0,
  paymentMethod: 'cash',
  tableNumber: undefined,

  addItem: (product) => {
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { product, quantity: 1 }] };
    });
  },

  removeItem: (productId) =>
    set((state) => ({ items: state.items.filter((i) => i.product.id !== productId) })),

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      ),
    }));
  },

  clearCart: () =>
    set({ items: [], customerName: '', orderNotes: '', promoCode: '', promoDiscount: 0 }),

  setCustomerName: (name) => set({ customerName: name }),
  setOrderNotes: (notes) => set({ orderNotes: notes }),
  setPromoCode: (code, discount) => set({ promoCode: code, promoDiscount: discount }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
  setTableNumber: (table) => set({ tableNumber: table }),

  getSubtotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  getTax: () => get().getSubtotal() * TAX_RATE,
  getServiceCharge: () => get().getSubtotal() * SERVICE_CHARGE_RATE,
  getTotal: () => {
    const sub = get().getSubtotal();
    const tax = get().getTax();
    const sc = get().getServiceCharge();
    const discount = get().promoDiscount;
    return Math.max(0, sub + tax + sc - discount);
  },
}));

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status, updatedAt: new Date() } : o
          ),
        })),
      getOrdersByStatus: (status) => get().orders.filter((o) => o.status === status),
    }),
    { name: 'coffee-orders' }
  )
);

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      isDarkMode: false,
      sidebarOpen: true,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    { name: 'coffee-ui' }
  )
);
