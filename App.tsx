
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { Orders } from './components/Orders';
import { Marketing } from './components/Marketing';
import { Settings } from './components/Settings';
import { Product, Order, ViewState } from './types';
import { Menu, Command } from 'lucide-react';
import { Logo } from './components/Logo';

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', sku: 'BA-HOOD-BLK-M', name: 'Alley Hoodie Black', size: 'M', costPrice: 20, sellingPrice: 55, stock: 12, category: 'Top' },
  { id: '2', sku: 'BA-HOOD-BLK-L', name: 'Alley Hoodie Black', size: 'L', costPrice: 20, sellingPrice: 55, stock: 4, category: 'Top' },
  { id: '3', sku: 'BA-TEE-WHT-M', name: 'Broken Basic Tee', size: 'M', costPrice: 8, sellingPrice: 25, stock: 50, category: 'Top' },
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Persistent State
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ba_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('ba_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ba_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ba_orders', JSON.stringify(orders));
  }, [orders]);

  const renderView = () => {
    switch(view) {
      case 'dashboard':
        return <Dashboard products={products} orders={orders} />;
      case 'inventory':
        return <Inventory products={products} setProducts={setProducts} />;
      case 'orders':
        return <Orders orders={orders} setOrders={setOrders} products={products} setProducts={setProducts} />;
      case 'marketing':
        return <Marketing orders={orders} />;
      case 'analytics':
        return <Dashboard products={products} orders={orders} />;
      case 'settings':
        return <Settings products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />;
      default:
        return <Dashboard products={products} orders={orders} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-black text-brand-white font-sans selection:bg-brand-accent selection:text-white overflow-hidden relative">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none fixed z-0"></div>

      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-black/80 backdrop-blur-xl border-b border-white/5 z-30 flex items-center justify-between px-6 md:hidden">
        <div className="flex items-center gap-2 text-white">
           <Logo className="h-8" />
        </div>
        <button onClick={() => setIsMobileMenuOpen(true)} className="text-white p-2 hover:bg-white/10 rounded-full transition">
          <Menu size={20} />
        </button>
      </div>

      <Sidebar 
        currentView={view} 
        setView={setView} 
        isMobileOpen={isMobileMenuOpen}
        closeMobileMenu={() => setIsMobileMenuOpen(false)}
      />
      
      <main className="flex-1 md:ml-0 pt-20 md:pt-0 overflow-y-auto relative z-10 h-screen custom-scrollbar">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
