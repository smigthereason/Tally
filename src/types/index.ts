export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  quantity: number;
  price: number;
  cost: number;
  size?: string;
  color?: string;
  category: string;
  inStock: boolean;
  minStockLevel: number;
  supplier: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
  date: Date;
  customer: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'success' | 'error';
  read: boolean;
  date: Date;
}

export interface Analytics {
  totalProducts: number;
  lowStockItems: number;
  totalSales: number;
  monthlyRevenue: number;
  topSellingProducts: Product[];
  salesData: { date: string; sales: number }[];
}

// Helper type for creating notifications without read status
export type CreateNotification = Omit<Notification, 'id' | 'date' | 'read'>;
