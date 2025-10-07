import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Product, Sale, Notification, Analytics, CreateNotification } from '../types';

interface InventoryContextType {
  products: Product[];
  sales: Sale[];
  notifications: Notification[];
  analytics: Analytics;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addSale: (sale: Omit<Sale, 'id'>) => void;
  markNotificationAsRead: (id: string) => void;
  addNotification: (notification: CreateNotification) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Nike Air Max',
      description: 'Running shoes',
      image: 'https://via.placeholder.com/150',
      quantity: 50,
      price: 120,
      cost: 80,
      size: '42',
      color: 'Black',
      category: 'Shoes',
      inStock: true,
      minStockLevel: 10,
      supplier: 'Nike Inc.',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Cotton T-Shirt',
      description: 'Comfortable cotton t-shirt',
      image: 'https://via.placeholder.com/150',
      quantity: 5,
      price: 25,
      cost: 15,
      size: 'M',
      color: 'White',
      category: 'Clothes',
      inStock: true,
      minStockLevel: 10,
      supplier: 'Fashion Co.',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  const [sales, setSales] = useState<Sale[]>([
    {
      id: '1',
      productId: '1',
      productName: 'Nike Air Max',
      quantity: 2,
      price: 120,
      total: 240,
      date: new Date(),
      customer: 'John Doe',
    },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Low Stock Alert',
      message: 'Cotton T-Shirt is running low (5 items left)',
      type: 'warning',
      read: false,
      date: new Date(),
    },
  ]);

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setProducts(prev => [...prev, newProduct]);
    
    if (productData.quantity <= productData.minStockLevel) {
      addNotification({
        title: 'Low Stock Alert',
        message: `${productData.name} is running low (${productData.quantity} items left)`,
        type: 'warning',
      });
    }
  };

  const updateProduct = (id: string, productData: Partial<Product>) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, ...productData, updatedAt: new Date() } : p
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addSale = (saleData: Omit<Sale, 'id'>) => {
    const newSale: Sale = {
      ...saleData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setSales(prev => [...prev, newSale]);

    const product = products.find(p => p.id === saleData.productId);
    if (product) {
      const newQuantity = product.quantity - saleData.quantity;
      updateProduct(saleData.productId, { 
        quantity: newQuantity,
        inStock: newQuantity > 0
      });
    }
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const addNotification = (notificationData: CreateNotification) => {
    const newNotification: Notification = {
      ...notificationData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const analytics: Analytics = {
    totalProducts: products.length,
    lowStockItems: products.filter(p => p.quantity <= p.minStockLevel).length,
    totalSales: sales.reduce((sum, sale) => sum + sale.total, 0),
    monthlyRevenue: sales
      .filter(sale => sale.date.getMonth() === new Date().getMonth())
      .reduce((sum, sale) => sum + sale.total, 0),
    topSellingProducts: products
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5),
    salesData: Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return {
        date: date.toLocaleDateString(),
        sales: Math.floor(Math.random() * 1000) + 500,
      };
    }).reverse(),
  };

  return (
    <InventoryContext.Provider value={{
      products,
      sales,
      notifications,
      analytics,
      addProduct,
      updateProduct,
      deleteProduct,
      addSale,
      markNotificationAsRead,
      addNotification,
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
