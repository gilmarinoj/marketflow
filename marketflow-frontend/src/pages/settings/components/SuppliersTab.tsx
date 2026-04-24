import { useState, memo } from 'react';
import { Truck, Plus, Loader2, Search, Phone, MapPin, Mail } from 'lucide-react';
import { useSuppliers, useSupplierMutations } from '../../../hooks/useSettings';
import SupplierModal from './SupplierModal';

export const SuppliersTab = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: suppliers, isLoading } = useSuppliers();
  const { createSupplier } = useSupplierMutations();

  return (
    <div className="space-y-6 animate-in fade-in duration-300 font-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-sans">
            <Truck className="h-5 w-5 text-blue-600" />
            Proveedores
          </h2>
          <p className="text-sm text-slate-500 font-sans">Administra las empresas que abastecen tu inventario.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 font-sans"
        >
          <Plus className="h-4 w-4" />
          Nuevo Proveedor
        </button>
      </div>

      <div className="relative font-sans">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar proveedores..."
          className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-sans"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 font-sans">
        {isLoading ? (
          <div className="col-span-full py-12 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : (suppliers || []).length > 0 ? (
          suppliers?.map((sup) => (
            <div key={sup.id} className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all group font-sans">
              <div className="flex items-start justify-between mb-4 font-sans">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold font-sans">
                  {sup.name.charAt(0)}
                </div>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${sup.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                  {sup.isActive ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-sans">{sup.name}</h3>
              <div className="mt-3 space-y-2 font-sans">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                  <Phone className="h-3.5 w-3.5 font-sans" />
                  {sup.contact}
                </div>
                {sup.email && (
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                    <Mail className="h-3.5 w-3.5 font-sans" />
                    {sup.email}
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                  <MapPin className="h-3.5 w-3.5 font-sans" />
                  <span className="line-clamp-1 font-sans">{sup.address}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400 text-sm font-sans">No hay proveedores registrados.</div>
        )}
      </div>

      <SupplierModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={createSupplier} 
      />
    </div>
  );
});

SuppliersTab.displayName = 'SuppliersTab';
