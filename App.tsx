
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Layers, 
  Calculator, 
  Bot, 
  Megaphone,
  LogOut,
  Sparkles,
  User as UserIcon
} from 'lucide-react';
import { Order, Filament, PrintSettings, User, UserRole, OrderStatus } from './types';
import Dashboard from './components/Dashboard';
import OrderManager from './components/OrderManager';
import InventoryManager from './components/InventoryManager';
import CostCalculator from './components/CostCalculator';
import AIConsultant from './components/AIConsultant';
import MarketingManager from './components/MarketingManager';
import Login from './components/Login';
import PromotionFeed from './components/PromotionFeed';

const DEFAULT_SETTINGS: PrintSettings = {
  electricityPriceKwh: 0.85,
  printerWattage: 150,
  hourlyRate: 10.00,
  profitMargin: 50
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'inventory' | 'calculator' | 'ai' | 'marketing' | 'explore'>('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [filaments, setFilaments] = useState<Filament[]>([]);
  const [settings, setSettings] = useState<PrintSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('3dprint_user');
    const savedOrders = localStorage.getItem('3dprint_orders');
    const savedFilaments = localStorage.getItem('3dprint_filaments');
    const savedSettings = localStorage.getItem('3dprint_settings');

    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.name) {
          setUser(parsed);
          if (parsed.role === UserRole.CLIENT) {
            setActiveTab('explore');
          }
        }
      } catch (e) {
        sessionStorage.removeItem('3dprint_user');
      }
    }
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedFilaments) setFilaments(JSON.parse(savedFilaments));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('3dprint_user', JSON.stringify(user));
    } else {
      sessionStorage.removeItem('3dprint_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('3dprint_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('3dprint_filaments', JSON.stringify(filaments));
  }, [filaments]);

  useEffect(() => {
    localStorage.setItem('3dprint_settings', JSON.stringify(settings));
  }, [settings]);

  const handleCreateRequest = (projectName: string, price: number, paymentMethod: string) => {
    if (!user) return;
    
    const newRequest: Order = {
      id: Math.random().toString(36).substr(2, 9),
      customerName: user.name,
      projectName: projectName,
      status: OrderStatus.REQUESTED,
      filamentId: '',
      estimatedGrams: 0,
      estimatedHours: 0,
      price: price,
      paymentMethod: paymentMethod,
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString()
    };

    setOrders([newRequest, ...orders]);
  };

  const handleLogout = () => {
    if (window.confirm('Deseja realmente sair e voltar para a tela de login?')) {
      sessionStorage.removeItem('3dprint_user');
      setUser(null);
    }
  };

  const renderContent = () => {
    if (user?.role === UserRole.CLIENT && (activeTab === 'dashboard' || activeTab === 'explore')) {
      return <PromotionFeed onOrderRequest={handleCreateRequest} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard orders={orders} filaments={filaments} />;
      case 'explore':
        return <PromotionFeed onOrderRequest={handleCreateRequest} />;
      case 'orders':
        const displayOrders = user?.role === UserRole.ADMIN 
          ? orders 
          : orders.filter(o => o.customerName.toLowerCase() === user?.name.toLowerCase());
        return <OrderManager orders={displayOrders} setOrders={setOrders} filaments={filaments} />;
      case 'inventory':
        return <InventoryManager filaments={filaments} setFilaments={setFilaments} />;
      case 'calculator':
        return <CostCalculator settings={settings} filaments={filaments} setSettings={setSettings} />;
      case 'ai':
        return <AIConsultant />;
      case 'marketing':
        return <MarketingManager orders={orders} filaments={filaments} />;
      default:
        return user?.role === UserRole.ADMIN 
          ? <Dashboard orders={orders} filaments={filaments} /> 
          : <PromotionFeed onOrderRequest={handleCreateRequest} />;
    }
  };

  const getTitle = () => {
    switch(activeTab) {
      case 'dashboard': return user?.role === UserRole.ADMIN ? 'Painel de Controle' : 'Explorar Inspirações';
      case 'explore': return 'Explorar Inspirações';
      case 'orders': return user?.role === UserRole.ADMIN ? 'Gestão de Pedidos' : 'Meus Pedidos';
      case 'inventory': return 'Estoque de Filamentos';
      case 'calculator': return 'Calculadora de Custos';
      case 'ai': return 'Consultoria Inteligente';
      case 'marketing': return 'IA Geradora de Anúncios';
      default: return 'Moises Utilidades';
    }
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20 border-r border-slate-800">
        <div className="p-6">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Layers size={20} className="text-white" />
            </div>
            Moises <span className="text-indigo-400">Utilidades</span>
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          {user.role === UserRole.ADMIN ? (
            <>
              <NavItem icon={<LayoutDashboard size={20} />} label="Início" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
              <NavItem icon={<Package size={20} />} label="Pedidos" active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
              <NavItem icon={<Layers size={20} />} label="Materiais" active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} />
              <NavItem icon={<Calculator size={20} />} label="Calculadora" active={activeTab === 'calculator'} onClick={() => setActiveTab('calculator')} />
              <NavItem icon={<Megaphone size={20} />} label="Anúncios IA" active={activeTab === 'marketing'} onClick={() => setActiveTab('marketing')} />
            </>
          ) : (
            <>
              <NavItem icon={<Sparkles size={20} />} label="Explorar" active={activeTab === 'explore' || activeTab === 'dashboard'} onClick={() => setActiveTab('explore')} />
              <NavItem icon={<Package size={20} />} label="Meus Pedidos" active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
            </>
          )}
          <NavItem icon={<Bot size={20} />} label="Especialista IA" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            type="button" 
            onClick={handleLogout} 
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-all group cursor-pointer"
          >
            <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
            <span className="font-medium">Sair da Conta</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <h2 className="text-xl font-semibold text-slate-800">{getTitle()}</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-800 leading-none">{user.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{user.role === UserRole.ADMIN ? 'Administrador' : 'Cliente'}</p>
              </div>
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-white font-bold shadow-md ${user.role === UserRole.ADMIN ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
            
            <div className="h-8 w-px bg-slate-200"></div>

            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-lg transition-all text-xs font-bold group"
              title="Voltar para tela de login"
            >
              <LogOut size={14} className="group-hover:-translate-x-0.5 transition-transform" />
              Sair
            </button>
          </div>
        </header>
        <section className="flex-1 overflow-y-auto p-8 bg-slate-50/50">{renderContent()}</section>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

export default App;
