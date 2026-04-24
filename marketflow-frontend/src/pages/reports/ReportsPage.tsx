import { useState, useEffect, memo } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Loader2, TrendingUp, TrendingDown, Search, Download, Calendar } from 'lucide-react';
import { orderService } from '../../services/order.service';
import { productService } from '../../services/product.service';
import { categoryService } from '../../services/category.service';
import { userService } from '../../services/user.service';

// Importaciones de shadcn/ui
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";

const ActivityRow = memo(({ order }: { order: any }) => {
  const customer = order.customer;
  const time = new Date(order.orderDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  return (
    <tr className="hover:bg-surface-container-high/20 transition-colors group font-sans">
      <td className="px-8 py-4">
        <div className="flex items-center gap-3 font-sans">
          <div className="w-8 h-8 rounded-full border border-slate-100 bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] font-sans">
            {customer?.name?.charAt(0) || 'C'}
          </div>
          <div className="font-sans">
            <p className="text-sm font-semibold text-on-surface font-sans">{customer?.name || 'Cliente'}</p>
            <p className="text-[10px] text-on-surface-variant font-mono uppercase tracking-tighter font-sans">ID: #{order.id.slice(0, 5)}</p>
          </div>
        </div>
      </td>
      <td className="px-8 py-4 text-sm text-on-surface font-medium font-sans">
        Venta Procesada
      </td>
      <td className="px-8 py-4 font-sans">
        <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/20 text-secondary text-[10px] font-black uppercase tracking-tighter border border-secondary/10 font-sans">
          Completed
        </span>
      </td>
      <td className="px-8 py-4 text-xs font-mono text-on-surface-variant font-bold font-sans">
        {time}
      </td>
    </tr>
  );
});

// Configuración de colores para shadcn charts
const growthChartConfig = {
  newUsers: {
    label: "New Users",
    color: "#4d44e3", // Primary Monolith
  },
  returning: {
    label: "Returning",
    color: "#98b1f2", // Secondary Monolith
  },
} satisfies ChartConfig;

const categoryChartConfig = {
  value: {
    label: "Products",
  },
  category1: {
    label: "Category 1",
    color: "#4d44e3",
  },
  category2: {
    label: "Category 2",
    color: "#98b1f2",
  },
  category3: {
    label: "Category 3",
    color: "#eaedff",
  },
} satisfies ChartConfig;

const CATEGORY_COLORS = ['#4d44e3', '#98b1f2', '#eaedff'];

export default function ReportsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [growthData, setGrowthData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<{name: string, value: number, fill: string}[]>([]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [stats, setStats] = useState({
    users: 0,
    revenue: 0,
    sessions: 0,
  });

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        const [ordersResp, productsResp, categoriesResp, usersResp] = await Promise.all([
          orderService.getAll(1, 10),
          productService.getAll(1, 100),
          categoryService.getAll(),
          userService.getAll(1, 1),
        ]);

        const orders = ordersResp.data || [];
        const products = productsResp.data || [];

        setStats({
          users: usersResp.meta?.total || 0,
          revenue: (orders.length * 150) || 0, 
          sessions: (orders.length * 5) || 0
        });

        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentMonth = new Date().getMonth();
        const last6Months = [];
        
        for (let i = 5; i >= 0; i--) {
          const mIndex = (currentMonth - i + 12) % 12;
          last6Months.push({
            name: monthNames[mIndex],
            newUsers: Math.floor(Math.random() * 50) + 20,
            returning: Math.floor(Math.random() * 30) + 10
          });
        }
        setGrowthData(last6Months);

        const counts: Record<string, number> = {};
        products.forEach(p => {
          const catName = typeof p.category === 'object' ? p.category.name : 'Other';
          counts[catName] = (counts[catName] || 0) + 1;
        });
        
        const sortedCats = Object.entries(counts)
          .map(([name, value], index) => ({ 
            name, 
            value,
            fill: CATEGORY_COLORS[index % CATEGORY_COLORS.length]
          }))
          .sort((a,b) => b.value - a.value)
          .slice(0, 3);

        setCategoryData(sortedCats);
        setRecentOrders(orders.slice(0, 5));

      } catch (err: unknown) {
        console.error('Error fetching report data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReportData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-surface font-sans">
        <Loader2 className="h-10 w-10 animate-spin text-primary font-sans" />
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 font-sans max-w-[1400px] mx-auto pb-12 font-sans">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-10 font-sans">
        <div>
          <p className="text-on-surface-variant text-sm font-medium tracking-tight-custom mb-1 font-sans">
            Executive Performance
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight-custom text-on-surface font-sans uppercase">Enterprise Analytics</h1>
        </div>
        <div className="flex items-center gap-3 font-sans">
          <div className="hidden md:flex items-center bg-white/50 rounded-full px-4 py-1.5 border border-outline-variant/20 shadow-sm mr-4 font-sans">
            <Search className="h-4 w-4 text-slate-400 mr-2 font-sans" strokeWidth={1.5} />
            <input className="bg-transparent border-none focus:ring-0 text-sm p-0 w-48 placeholder:text-slate-400 font-sans" placeholder="Global search..." type="text"/>
          </div>
          <button className="px-4 py-2.5 rounded-lg text-sm font-semibold text-on-surface-variant bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center gap-2 font-sans border border-outline-variant/10 font-sans">
            <Download className="h-4 w-4 font-sans" />
            <span>Export</span>
          </button>
          <button className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-primary hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 shadow-lg shadow-primary/10 font-sans font-sans">
            <Calendar className="h-4 w-4 font-sans" />
            <span>Schedule</span>
          </button>
        </div>
      </div>

      {/* 2. Top KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 font-sans">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-outline-variant/10 font-sans">
          <div className="flex justify-between items-start mb-4 font-sans font-sans">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 font-sans">Total Users</p>
              <h3 className="text-3xl font-mono font-bold tight-tracking text-on-surface font-sans">{stats.users.toLocaleString()}</h3>
            </div>
            <span className="flex items-center gap-1 text-secondary text-xs font-bold bg-secondary-container/30 px-2 py-1 rounded-full font-sans">
              <TrendingUp className="h-3 w-3 font-sans" /> 12.5%
            </span>
          </div>
          <div className="h-16 w-full mt-2 overflow-hidden font-sans">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
              <path d="M0 35 Q 20 25, 40 30 T 80 15 T 100 20 L 100 40 L 0 40 Z" fill="url(#grad1)"></path>
              <path d="M0 35 Q 20 25, 40 30 T 80 15 T 100 20" fill="none" stroke="var(--color-primary)" strokeWidth="2"></path>
              <defs><linearGradient id="grad1" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" /><stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" /></linearGradient></defs>
            </svg>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-outline-variant/10 font-sans">
          <div className="flex justify-between items-start mb-4 font-sans font-sans">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 font-sans">Revenue (ARR)</p>
              <h3 className="text-3xl font-mono font-bold tight-tracking text-on-surface font-sans">${(stats.revenue / 1000).toFixed(1)}k</h3>
            </div>
            <span className="flex items-center gap-1 text-secondary text-xs font-bold bg-secondary-container/30 px-2 py-1 rounded-full font-sans">
              <TrendingUp className="h-3 w-3 font-sans" /> 8.2%
            </span>
          </div>
          <div className="h-16 w-full mt-2 overflow-hidden font-sans">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
              <path d="M0 30 Q 15 20, 30 25 T 60 10 T 100 5 L 100 40 L 0 40 Z" fill="url(#grad2)"></path>
              <path d="M0 30 Q 15 20, 30 25 T 60 10 T 100 5" fill="none" stroke="var(--color-secondary)" strokeWidth="2"></path>
              <defs><linearGradient id="grad2" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.2" /><stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0" /></linearGradient></defs>
            </svg>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-outline-variant/10 font-sans">
          <div className="flex justify-between items-start mb-4 font-sans font-sans">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1 font-sans">Active Sessions</p>
              <h3 className="text-3xl font-mono font-bold tight-tracking text-on-surface font-sans">{stats.sessions}</h3>
            </div>
            <span className="flex items-center gap-1 text-tertiary text-xs font-bold bg-error-container/20 px-2 py-1 rounded-full font-sans">
              <TrendingDown className="h-3 w-3 font-sans" /> 3.1%
            </span>
          </div>
          <div className="h-16 w-full mt-2 overflow-hidden font-sans">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
              <path d="M0 10 Q 25 15, 50 12 T 75 25 T 100 30 L 100 40 L 0 40 Z" fill="url(#grad3)"></path>
              <path d="M0 10 Q 25 15, 50 12 T 75 25 T 100 30" fill="none" stroke="var(--color-tertiary)" strokeWidth="2"></path>
              <defs><linearGradient id="grad3" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0%" stopColor="var(--color-tertiary)" stopOpacity="0.2" /><stop offset="100%" stopColor="var(--color-tertiary)" stopOpacity="0" /></linearGradient></defs>
            </svg>
          </div>
        </div>
      </div>

      {/* 3. Main Chart Section con shadcn/ui */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 font-sans font-sans">
        <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5 font-sans">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 font-sans">
            <div>
              <h2 className="text-lg font-bold text-on-surface tight-tracking font-sans font-sans">Monthly User Growth</h2>
              <p className="text-sm text-on-surface-variant font-sans font-sans">Comparative analysis of new vs returning segments.</p>
            </div>
            <select className="text-xs font-bold border-none bg-surface-container-low rounded-lg focus:ring-0 p-2 font-sans font-sans outline-none">
              <option>Last 12 Months</option>
            </select>
          </div>
          
          <ChartContainer config={growthChartConfig} className="h-[300px] w-full">
            <AreaChart data={growthData}>
              <defs>
                <linearGradient id="cNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="cRet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-outline-variant)" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="var(--color-outline-variant)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 10, fontWeight: 700, fontFamily: 'JetBrains Mono'}} 
                dy={10}
              />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area 
                type="monotone" 
                dataKey="returning" 
                stroke="var(--color-outline-variant)" 
                strokeWidth={2} 
                fill="url(#cRet)" 
              />
              <Area 
                type="monotone" 
                dataKey="newUsers" 
                stroke="var(--color-primary)" 
                strokeWidth={2} 
                fill="url(#cNew)" 
              />
            </AreaChart>
          </ChartContainer>
        </div>

        {/* Category Distribution - Shadcn Implementation */}
        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5 flex flex-col justify-between font-sans">
          <div>
            <h2 className="text-lg font-bold text-on-surface tight-tracking mb-1 font-sans">Category Distribution</h2>
            <p className="text-sm text-on-surface-variant font-sans">Access patterns by product category.</p>
          </div>
          
          <ChartContainer config={categoryChartConfig} className="relative flex items-center justify-center py-6 h-64 font-sans">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none font-sans">
              <span className="text-2xl font-mono font-bold text-on-surface">92%</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase font-sans tracking-widest">Retention</span>
            </div>
          </ChartContainer>

          <div className="space-y-3 mt-6 font-sans">
            {categoryData.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between font-sans">
                <div className="flex items-center gap-2 font-sans">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.fill }}></div>
                  <span className="text-xs font-medium text-on-surface font-sans">{entry.name}</span>
                </div>
                <span className="text-xs font-mono font-bold text-on-surface-variant font-sans">
                  {Math.round((entry.value / (categoryData.reduce((a,b)=>a+b.value,0) || 1)) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Activity & Health Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 font-sans font-sans">
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/5 font-sans">
          <div className="px-8 py-6 border-b border-outline-variant/10 flex items-center justify-between font-sans font-sans">
            <h2 className="text-lg font-bold text-on-surface tight-tracking font-sans font-sans">Recent Activity Log</h2>
            <button className="text-xs font-bold text-primary hover:underline font-sans uppercase tracking-widest font-sans">View All</button>
          </div>
          <div className="overflow-x-auto font-sans">
            <table className="w-full text-left border-collapse font-sans">
              <thead>
                <tr className="bg-surface-container-low/50 font-sans">
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans font-sans">User</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans font-sans">Action</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans font-sans">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans font-sans">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 font-sans font-sans">
                {recentOrders.map(order => <ActivityRow key={order.id} order={order} />)}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5 font-sans font-sans">
          <div className="flex items-center justify-between mb-8 font-sans font-sans">
            <h2 className="text-lg font-bold text-on-surface tight-tracking font-sans">System Health</h2>
            <div className="flex items-center gap-1.5 bg-secondary-container/20 px-3 py-1 rounded-full font-sans">
              <span className="w-2 h-2 rounded-full bg-secondary font-sans"></span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-tight font-sans">Excellent</span>
            </div>
          </div>
          <div className="space-y-8 font-sans font-sans">
            <div className="font-sans">
              <div className="flex items-end justify-between mb-2 font-sans">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-sans">CPU UTILIZATION</span>
                <span className="text-xs font-mono font-bold text-on-surface font-sans">14.2%</span>
              </div>
              <div className="h-8 flex items-end gap-1 font-sans">
                {[20, 30, 45, 25, 15, 35, 50, 20].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-sm font-sans ${h > 40 ? 'bg-secondary' : 'bg-secondary-container/30'}`} style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>
            <div className="font-sans">
              <div className="flex items-end justify-between mb-2 font-sans font-sans">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-sans">MEMORY USAGE</span>
                <span className="text-xs font-mono font-bold text-on-surface font-sans">3.8 GB</span>
              </div>
              <div className="h-8 flex items-end gap-1 font-sans font-sans">
                {[40, 45, 42, 55, 48, 45, 46, 44].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-sm font-sans ${h > 50 ? 'bg-primary' : 'bg-primary-container'}`} style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>
            <div className="pt-4 grid grid-cols-2 gap-4 font-sans font-sans">
              <div className="bg-surface-container-low p-3 rounded-lg font-sans">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1 font-sans">Latency</p>
                <p className="text-sm font-mono font-bold text-on-surface font-sans">142ms</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-lg font-sans">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1 font-sans">Errors</p>
                <p className="text-sm font-mono font-bold text-on-surface font-sans">0.02%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
