import { useState, memo } from 'react';
import { 
  Search, 
  Loader2, 
  Users, 
  MapPin, 
  Phone, 
  Mail,
  ChevronLeft, 
  ChevronRight,
  UserPlus,
  AlertCircle
} from 'lucide-react';
import { useCustomers, useCustomerMutations } from '../../hooks/useCustomers';
import type { Customer } from '../../types/order.types';
import CustomerModal from './components/CustomerModal';

const CustomerCard = memo(({ customer }: { customer: Customer }) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/50 transition-all hover:shadow-md hover:border-blue-100 group">
    <div className="flex items-start justify-between">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
        {customer.name.charAt(0)}
      </div>
      <span className={`rounded-full px-2 py-1 text-[10px] font-black uppercase tracking-tighter ${
        customer.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
      }`}>
        {customer.isActive ? 'Activo' : 'Inactivo'}
      </span>
    </div>
    <div className="mt-4">
      <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{customer.name}</h3>
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <MapPin className="h-4 w-4 flex-shrink-0" />
          <span className="line-clamp-1">{customer.city}, {customer.country}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Phone className="h-4 w-4 flex-shrink-0" />
          <span>{customer.contact}</span>
        </div>
      </div>
    </div>
    <div className="mt-6 flex gap-2">
      <button className="flex-1 rounded-xl bg-slate-50 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors">
        Ver Perfil
      </button>
      <button className="rounded-xl bg-slate-50 p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 transition-colors">
        <Mail className="h-4 w-4" />
      </button>
    </div>
  </div>
));

export default function CustomersPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Usando React Query hook
  const { data, isLoading, isError } = useCustomers(page, 12);
  const { createCustomer } = useCustomerMutations();

  const customers = data?.data || [];
  const totalPages = data?.meta.lastPage || 1;

  const handleCreateCustomer = async (formData: Partial<Customer>) => {
    await createCustomer(formData);
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isError) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4 text-rose-600 font-sans">
        <AlertCircle className="h-12 w-12" />
        <p className="font-bold">Error al cargar los clientes</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Clientes</h1>
          <p className="mt-1 text-slate-500">Base de datos de clientes y relaciones comerciales.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
        >
          <UserPlus className="h-5 w-5" />
          Nuevo Cliente
        </button>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, ciudad o país..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer) => (
              <CustomerCard key={customer.id} customer={customer} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <Users className="mx-auto h-12 w-12 text-slate-200" />
              <p className="mt-4 text-sm font-medium text-slate-500">No se encontraron clientes</p>
            </div>
          )}
        </div>
      )}

      {!isLoading && customers.length > 0 && (
        <div className="flex items-center justify-between border-t border-slate-100 pt-8 pb-4">
          <p className="text-sm text-slate-500">
            Página <span className="font-bold text-slate-900">{page}</span> de <span className="font-bold text-slate-900">{totalPages}</span>
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <CustomerModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateCustomer} 
      />
    </div>
  );
}
