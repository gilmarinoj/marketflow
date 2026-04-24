import { useState, memo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Loader2, 
  ShoppingCart, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useOrders, useOrderMutations } from '../../hooks/useOrders';
import type { Order, CreateOrderDto } from '../../types/order.types';
import OrderModal from './components/OrderModal';

const OrderRow = memo(({ order }: { order: Order }) => {
  return (
    <tr className="group border-b border-slate-50 transition-colors hover:bg-slate-50/50 font-sans">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500 font-mono text-xs font-bold">
            #{order.id.slice(0, 4)}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">{order.customer.name}</p>
            <p className="text-xs text-slate-500">{new Date(order.orderDate).toLocaleDateString()}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm font-medium text-slate-600">
          {order.orderDetails.length} ítems
        </span>
      </td>
      <td className="px-6 py-4">
        {order.isActive ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter text-emerald-600 border border-emerald-100">
            <CheckCircle2 className="h-3 w-3" /> Entregado
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter text-amber-600 border border-amber-100">
            <Clock className="h-3 w-3" /> Procesando
          </span>
        )}
      </td>
      <td className="px-6 py-4 text-right">
        <button className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white hover:text-indigo-600 hover:shadow-sm">
          <Eye className="h-4 w-4" />
        </button>
      </td>
    </tr>
  );
});

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError } = useOrders(page, 10);
  const { createOrder } = useOrderMutations();

  const orders = data?.data || [];
  const totalPages = data?.meta.lastPage || 1;

  const handleCreateOrder = async (formData: CreateOrderDto) => {
    await createOrder(formData);
  };

  if (isError) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4 text-rose-600 font-sans">
        <AlertCircle className="h-12 w-12" />
        <p className="font-bold">Error al cargar las órdenes</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 font-sans text-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-sans">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans text-sans">Órdenes</h1>
          <p className="mt-1 text-slate-500">Gestión de pedidos y flujo de ventas.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700"
        >
          <Plus className="h-5 w-5" />
          Crear Pedido
        </button>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por cliente o ID de pedido..."
            className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 shadow-sm">
            <Filter className="h-4 w-4" />
            Estado
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-slate-100 bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Pedido / Cliente</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Detalles</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Estado</th>
                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-indigo-600" />
                    <p className="mt-2 text-sm text-slate-500">Cargando historial...</p>
                  </td>
                </tr>
              ) : orders.length > 0 ? (
                orders.map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center">
                    <ShoppingCart className="mx-auto h-12 w-12 text-slate-200" />
                    <p className="mt-4 text-sm font-medium text-slate-500">No hay órdenes registradas</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 bg-slate-50/30">
          <p className="text-sm text-slate-500 font-sans">
            Página <span className="font-bold text-slate-900">{page}</span> de <span className="font-bold text-slate-900">{totalPages}</span>
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || isLoading}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || isLoading}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <OrderModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrder}
      />
    </div>
  );
}
