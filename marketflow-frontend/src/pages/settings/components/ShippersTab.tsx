import { useState, memo } from 'react';
import { Settings2, Plus, Loader2, Search, Truck, Phone } from 'lucide-react';
import { useShippers, useShipperMutations } from '../../../hooks/useSettings';
import ShipperModal from './ShipperModal';

export const ShippersTab = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading } = useShippers();
  const { mutateAsync: createShipper } = useShipperMutations();
  
  const shippers = data?.data || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300 font-sans text-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-sans">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-blue-600" />
            Transportistas
          </h2>
          <p className="text-sm text-slate-500 font-sans">Configura tus aliados de logística y envío.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all font-sans"
        >
          <Plus className="h-4 w-4" />
          Nuevo Transportista
        </button>
      </div>

      <div className="relative font-sans">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar transportistas..."
          className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white outline-none font-sans"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 font-sans">
        {isLoading ? (
          <div className="col-span-full py-12 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : shippers.length > 0 ? (
          shippers.map((shipper) => (
            <div key={shipper.id} className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all flex items-center justify-between group font-sans">
              <div className="flex items-center gap-4 font-sans">
                <div className="h-12 w-12 rounded-2xl bg-slate-50 text-slate-600 flex items-center justify-center font-sans">
                  <Truck className="h-6 w-6 font-sans" />
                </div>
                <div className="font-sans">
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-sans">{shipper.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                    <Phone className="h-3 w-3 font-sans" />
                    {shipper.phone}
                  </div>
                </div>
              </div>
              <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline font-sans">
                Editar
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400 text-sm font-sans">No hay transportistas registrados.</div>
        )}
      </div>

      <ShipperModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={createShipper} 
      />
    </div>
  );
});

ShippersTab.displayName = 'ShippersTab';
