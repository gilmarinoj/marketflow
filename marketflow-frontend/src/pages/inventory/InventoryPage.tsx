import { useState, useMemo, memo } from 'react';
import { 
  Warehouse as WarehouseIcon, 
  Search, 
  Filter, 
  Loader2, 
  Package, 
  AlertTriangle,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { useStock, useWarehouses, useInventoryMutations } from '../../hooks/useInventory';
import type { Stock, CreateWarehouseDto } from '../../types/order.types';

// Componentes Modales
import WarehouseModal from './components/WarehouseModal';
import StockMovementsModal from './components/StockMovementsModal';

const StockRow = memo(({ stock }: { stock: Stock }) => {
  const isLowStock = stock.quantity < 10;

  return (
    <tr className="group border-b border-slate-50 transition-colors hover:bg-slate-50/50 font-sans">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            isLowStock ? 'bg-rose-50 text-rose-500' : 'bg-slate-100 text-slate-500'
          }`}>
            <Package className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">{stock.product.name}</p>
            <p className="text-xs text-slate-500">ID: {stock.id.slice(0, 8)}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <WarehouseIcon className="h-4 w-4 text-slate-400" />
          <span className="text-sm font-semibold text-slate-600">
            {stock.warehouse.name}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className={`font-mono text-sm font-bold ${
              isLowStock ? 'text-rose-600' : 'text-slate-900'
            }`}>
              {stock.quantity}
            </span>
            <span className="text-xs text-slate-400">unidades</span>
          </div>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${
                isLowStock ? 'bg-rose-500' : 'bg-blue-500'
              }`}
              style={{ width: `${Math.min((stock.quantity / 50) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        {isLowStock ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter text-rose-600 border border-rose-100 animate-pulse">
            <AlertTriangle className="h-3 w-3" /> Reponer Stock
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter text-emerald-600 border border-emerald-100">
            Normal
          </span>
        )}
      </td>
      <td className="px-6 py-4 text-right text-xs text-slate-400 font-mono">
        {new Date(stock.updatedAt).toLocaleDateString()}
      </td>
    </tr>
  );
});

export default function InventoryPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Estados de Modales
  const [isWarehouseModalOpen, setIsWarehouseModalOpen] = useState(false);
  const [isMovementsModalOpen, setIsMovementsModalOpen] = useState(false);

  // ✅ Usando React Query hooks
  const { data: stockData, isLoading: isLoadingStock, isError: isErrorStock } = useStock(page, 10);
  const { data: warehouseData } = useWarehouses(1, 1);
  const { createWarehouse } = useInventoryMutations();

  const totalPages = stockData?.meta?.lastPage || 1;
  const activeWarehousesCount = warehouseData?.meta?.total || 0;

  const handleCreateWarehouse = async (formData: CreateWarehouseDto) => {
    await createWarehouse(formData);
  };

  // ✅ Corregida advertencia de dependencias
  const filteredStocks = useMemo(() => {
    const rawStocks = stockData?.data || [];
    return rawStocks.filter(s => 
      s.product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [stockData, searchTerm]);

  if (isErrorStock) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4 text-rose-600 font-sans">
        <AlertCircle className="h-12 w-12" />
        <p className="font-bold">Error al cargar el inventario</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventario</h1>
          <p className="mt-1 text-slate-500">Supervisión en tiempo real de existencias en todas las bodegas.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsMovementsModalOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
          >
            <TrendingUp className="h-4 w-4" />
            Movimientos
          </button>
          <button 
            onClick={() => setIsWarehouseModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
          >
            <WarehouseIcon className="h-5 w-5" />
            Nueva Bodega
          </button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Existencias Totales</p>
          <p className="mt-2 text-3xl font-black text-slate-900 font-mono">
            {(stockData?.data || []).reduce((acc, curr) => acc + curr.quantity, 0)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Productos con Bajo Stock</p>
          <p className="mt-2 text-3xl font-black text-rose-600 font-mono">
            {(stockData?.data || []).filter(s => s.quantity < 10).length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Bodegas Activas</p>
          <p className="mt-2 text-3xl font-black text-blue-600 font-mono">{activeWarehousesCount}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Filtrar por nombre de producto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
          <Filter className="h-4 w-4" />
          Filtrar Bodega
        </button>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-slate-100 bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Producto</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Ubicación</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Nivel de Stock</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Estado</th>
                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">Última Act.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoadingStock ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
                    <p className="mt-2 text-sm text-slate-500">Sincronizando existencias...</p>
                  </td>
                </tr>
              ) : filteredStocks.length > 0 ? (
                filteredStocks.map((stock) => (
                  <StockRow key={stock.id} stock={stock} />
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <Package className="mx-auto h-12 w-12 text-slate-200" />
                    <p className="mt-4 text-sm font-medium text-slate-500">No hay existencias registradas</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 bg-slate-50/30 font-sans">
          <p className="text-sm text-slate-500">
            Mostrando <span className="font-bold text-slate-900">{filteredStocks.length}</span> registros
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || isLoadingStock}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || isLoadingStock}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <WarehouseModal 
        isOpen={isWarehouseModalOpen} 
        onClose={() => setIsWarehouseModalOpen(false)} 
        onSubmit={handleCreateWarehouse} 
      />

      <StockMovementsModal 
        isOpen={isMovementsModalOpen} 
        onClose={() => setIsMovementsModalOpen(false)} 
      />
    </div>
  );
}
