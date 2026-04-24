import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { productService } from '../../services/product.service';
import { orderService } from '../../services/order.service';
import { customerService } from '../../services/customer.service';
import { stockService } from '../../services/stock.service';
import { useAuthStore } from '../../store/auth.store';
import type { Product } from '../../types/product.types';
import type { Stock } from '../../types/order.types';

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    customers: 0,
    revenue: 0,
    revenueTrend: '+0.0%',
    productsTrend: '+0.0%',
    ordersTrend: '+0.0%',
    customersTrend: '+0.0%'
  });
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [lowStockAlerts, setLowStockAlerts] = useState<Stock[]>([]);
  
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [
          productResponse, 
          orderResponse, 
          customerResponse,
          stockResponse
        ] = await Promise.all([
          productService.getAll(1, 10),
          orderService.getAll(1, 10),
          customerService.getAll(1, 10),
          stockService.getAll(1, 100)
        ]);

        const simulatedRevenue = orderResponse.meta?.total ? orderResponse.meta.total * 150 : 0; 

        setStats({
          products: productResponse.meta?.total || 0,
          orders: orderResponse.meta?.total || 0,
          customers: customerResponse.meta?.total || 0,
          revenue: simulatedRevenue,
          revenueTrend: '+12.4%',
          productsTrend: '+4.1%',
          ordersTrend: 'HIGH',
          customersTrend: '+18%'
        });

        setRecentProducts(productResponse.data.slice(0, 4));

        const criticalStock = stockResponse.data.filter(s => s.quantity < 10).slice(0, 3);
        setLowStockAlerts(criticalStock);

      } catch (err: unknown) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-8 mt-10">
        <div className="grid grid-cols-4 gap-6">
          <div className="h-32 bg-surface-container-high rounded-2xl"></div>
          <div className="h-32 bg-surface-container-high rounded-2xl"></div>
          <div className="h-32 bg-surface-container-high rounded-2xl"></div>
          <div className="h-32 bg-surface-container-high rounded-2xl"></div>
        </div>
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 h-96 bg-surface-container-high rounded-3xl"></div>
          <div className="h-96 bg-surface-container-high rounded-3xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-10">
        <div>
          <p className="text-on-surface-variant text-sm font-medium tracking-tight-custom mb-1 font-sans">
            Morning, {user?.name?.split(' ')[0] || 'Executive'}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight-custom text-on-surface font-sans">Enterprise Overview</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 rounded-lg text-sm font-semibold text-on-surface-variant bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center gap-2 font-sans">
            <span className="material-symbols-outlined text-lg font-sans">ios_share</span>
            <span>Export</span>
          </button>
          <button className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-primary hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 shadow-lg shadow-primary/10 font-sans">
            <Download className="h-4 w-4" />
            <span>Download Report</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-container/30 rounded-lg text-primary">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary-container/20 px-2 py-1 rounded-full">
              {stats.revenueTrend}
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-widest mb-1 font-sans">Total Revenue</p>
          <h3 className="text-2xl font-mono font-medium text-on-surface">
            ${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          <p className="text-[10px] text-on-surface-variant/60 mt-2 font-sans">vs. previous period</p>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-container/20 rounded-lg text-secondary">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary-container/20 px-2 py-1 rounded-full">
              {stats.productsTrend}
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-widest mb-1 font-sans">Active Inventory</p>
          <h3 className="text-2xl font-mono font-medium text-on-surface">{stats.products.toLocaleString()}</h3>
          <p className="text-[10px] text-on-surface-variant/60 mt-2 font-sans">Currently tracked items</p>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tertiary-container/10 rounded-lg text-tertiary">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary bg-tertiary-container/10 px-2 py-1 rounded-full">
              {stats.ordersTrend}
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-widest mb-1 font-sans">Low Stock Alerts</p>
          <h3 className="text-2xl font-mono font-medium text-on-surface">{lowStockAlerts.length}</h3>
          <p className="text-[10px] text-on-surface-variant/60 mt-2 font-sans">Requires immediate action</p>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-container/30 rounded-lg text-primary">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary-container/20 px-2 py-1 rounded-full">
              {stats.customersTrend}
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-widest mb-1 font-sans">Customer Growth</p>
          <h3 className="text-2xl font-mono font-medium text-on-surface">{stats.customers.toLocaleString()}</h3>
          <p className="text-[10px] text-on-surface-variant/60 mt-2 font-sans">New leads this period</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6 font-sans">
          <div className="flex items-center justify-between font-sans">
            <h2 className="text-lg font-bold tracking-tight-custom font-sans">Recent Products</h2>
            <a className="text-primary text-xs font-bold uppercase tracking-widest hover:underline cursor-pointer font-sans">View Ledger</a>
          </div>
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-ambient font-sans">
            <div className="overflow-x-auto font-sans">
              <table className="w-full text-left border-collapse font-sans">
                <thead>
                  <tr className="bg-surface-container-low/50 font-sans">
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans">Product Details</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans">SKU</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right font-sans">Price</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right font-sans">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low font-sans">
                  {recentProducts.length > 0 ? recentProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-surface-container transition-colors group font-sans">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden text-primary font-sans">
                            <span className="material-symbols-outlined font-sans">inventory_2</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors line-clamp-1 font-sans">{product.name}</p>
                            <p className="text-[10px] text-on-surface-variant line-clamp-1 font-sans">{typeof product.category === 'object' ? product.category.name : 'General'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-mono text-xs text-on-surface-variant uppercase">{product.id.slice(0, 8)}</span>
                      </td>
                      <td className="px-6 py-5 text-right font-sans">
                        <span className="font-mono text-sm font-medium">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="px-6 py-5 text-right font-sans">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${product.isActive ? 'bg-secondary-container/20 text-secondary' : 'bg-primary-container/40 text-on-primary-container'} font-sans`}>
                          {product.isActive ? 'Active' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-sm text-on-surface-variant font-sans">No recent products found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6 font-sans">
          <div className="flex items-center justify-between font-sans">
            <h2 className="text-lg font-bold tracking-tight-custom font-sans">Attention Required</h2>
            <span className="bg-tertiary-container/20 text-tertiary text-[10px] font-black px-2 py-0.5 rounded font-sans">{lowStockAlerts.length} ALERTS</span>
          </div>
          <div className="space-y-4 font-sans">
            {lowStockAlerts.length > 0 ? lowStockAlerts.map((stock) => {
              const product = stock.product as Product;
              const isCritical = stock.quantity < 5;
              return (
                <div key={stock.id} className={`p-4 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-3 relative overflow-hidden font-sans ${isCritical ? 'border border-tertiary/10' : 'border border-outline-variant/10'}`}>
                  {isCritical && <div className="absolute top-0 right-0 w-16 h-16 bg-tertiary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`material-symbols-outlined text-lg ${isCritical ? 'text-tertiary' : 'text-on-surface-variant'}`}>
                        {isCritical ? 'error' : 'inventory'}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${isCritical ? 'text-tertiary' : 'text-on-surface-variant'}`}>
                        {isCritical ? 'Critical Low' : 'Low Stock Warning'}
                      </span>
                    </div>
                    <span className="text-[10px] text-on-surface-variant font-sans">Live</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface line-clamp-1 font-sans">{product?.name || 'Unknown Product'}</p>
                    <div className="flex items-center gap-2 mt-1 font-sans">
                      <span className="text-xs text-on-surface-variant font-sans">Current Stock:</span>
                      <span className={`font-mono text-xs font-bold ${isCritical ? 'text-tertiary' : 'text-on-surface'}`}>{stock.quantity} units</span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className={`h-full ${isCritical ? 'bg-tertiary' : 'bg-on-surface-variant'}`} style={{ width: `${Math.max(10, (stock.quantity / 15) * 100)}%` }}></div>
                  </div>
                  <button className={`w-full py-2 text-xs font-bold rounded-lg transition-colors font-sans ${isCritical ? 'bg-tertiary text-white hover:bg-tertiary-dim' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'}`}>
                    {isCritical ? 'Restock Now' : 'Create Purchase Order'}
                  </button>
                </div>
              );
            }) : (
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/10 shadow-sm flex flex-col gap-3 opacity-60 font-sans">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-lg">check_circle</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans">Resolved</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface font-sans">System Optimal</p>
                  <p className="text-[10px] text-secondary font-bold font-sans">All stock levels normal</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
