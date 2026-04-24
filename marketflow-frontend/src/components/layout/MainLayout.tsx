import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Warehouse, 
  LogOut, 
  Menu, 
  X,
  Bell,
  BarChart3,
  Settings2,
  BookOpen,
  LifeBuoy,
  Search,
  Command,
  Plus
} from 'lucide-react';
import { useAuthStore } from '../../store/auth.store';

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Overview' },
    { to: '/inventory', icon: Warehouse, label: 'Inventory' },
    { to: '/products', icon: Package, label: 'Products' },
    { to: '/orders', icon: ShoppingCart, label: 'Orders' },
    { to: '/customers', icon: Users, label: 'Customers' },
    { to: '/reports', icon: BarChart3, label: 'Analytics' },
    { to: '/settings', icon: Settings2, label: 'Settings' },
  ];

  return (
    <div className="flex min-h-screen bg-surface font-sans text-on-surface font-sans">
      {/* Sidebar Navigation Shell */}
      <aside className={`fixed left-0 top-0 h-screen overflow-y-auto bg-surface-container-low flex flex-col p-6 gap-8 z-50 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shrink-0">
            <Warehouse className="h-4 w-4" />
          </div>
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight-custom text-on-surface">Executive</span>}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="ml-auto rounded-lg p-1 text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            {isSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                  isActive 
                    ? 'text-primary font-semibold bg-surface-container-lowest shadow-sm scale-[0.98]' 
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.5 : 1.5} />
                  {isSidebarOpen && <span>{item.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-1">
          <button className="flex items-center gap-3 px-4 py-2 rounded-lg text-on-surface-variant text-xs hover:text-primary transition-colors">
            <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            {isSidebarOpen && <span>Documentation</span>}
          </button>
          <button className="flex items-center gap-3 px-4 py-2 rounded-lg text-on-surface-variant text-xs hover:text-primary transition-colors">
            <LifeBuoy className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            {isSidebarOpen && <span>Support</span>}
          </button>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-error text-xs hover:bg-error/10 transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            {isSidebarOpen && <span>Logout</span>}
          </button>

          {isSidebarOpen && (
            <div className="mt-4 p-4 rounded-xl bg-white/40 border border-outline-variant/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Workspace</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary font-bold">
                  {user?.name?.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface line-clamp-1">{user?.name}</p>
                  <p className="text-[10px] text-on-surface-variant">{user?.role} Plan</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-40 w-full glass-header flex items-center justify-between px-8 h-20 font-sans">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md font-sans">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant h-5 w-5" strokeWidth={1.5} />
              <input 
                className="w-full bg-surface-container-low border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/50 outline-none transition-all font-sans" 
                placeholder="Search across workspace..." 
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors font-sans">
              <Command className="h-4 w-4" strokeWidth={1.5} />
              <span>K</span>
            </button>
            <div className="h-6 w-px bg-outline-variant/20 mx-2"></div>
            <button className="relative p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors font-sans">
              <Bell className="h-5 w-5" strokeWidth={1.5} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-tertiary rounded-full border-2 border-white"></span>
            </button>
            <button className="bg-gradient-to-br from-primary to-on-primary-fixed-variant hover:from-on-primary-fixed-variant hover:to-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all active:scale-[0.97] font-sans">
              <Plus className="h-5 w-5" />
              <span>Add Product</span>
            </button>
          </div>
        </header>

        {/* Content Stage */}
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
