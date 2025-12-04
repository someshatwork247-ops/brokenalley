export interface Product {
  id: string;
  sku: string;
  name: string;
  size: string;
  costPrice: number;
  sellingPrice: number;
  stock: number;
  category: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  date: string; // ISO String
}

export interface OrderItem {
  productId: string;
  productName: string;
  size: string;
  sku: string;
  quantity: number;
  priceAtSale: number;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  itemsSold: number;
  lowStockCount: number;
}

export type ViewState = 'dashboard' | 'inventory' | 'orders' | 'analytics' | 'marketing' | 'settings';