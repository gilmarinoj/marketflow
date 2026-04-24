import { X, TrendingUp, PackagePlus, PackageMinus, Loader2, AlertCircle } from 'lucide-react';
import { useStockMovements } from '../../../hooks/useMovements';

interface StockMovementsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StockMovementsModal({ isOpen, onClose }: StockMovementsModalProps) {
  const { data: movements, isLoading, isError } = useStockMovements();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans text-sans">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50">
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 font-sans">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              Movimientos Recientes
            </h3>
            <p className="text-xs text-slate-500 mt-1">Historial de entradas y salidas de stock</p>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex h-40 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
          ) : isError ? (
            <div className="flex h-40 flex-col items-center justify-center gap-2 text-rose-600">
              <AlertCircle className="h-8 w-8" />
              <p className="text-sm font-bold">Error al cargar movimientos</p>
            </div>
          ) : (
            <div className="relative space-y-6 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent font-sans">
              {movements?.map((mov) => {
                const isEntry = mov.type === 'IN';
                return (
                  <div key={mov.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <div className={`flex h-full w-full items-center justify-center rounded-full ${isEntry ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        {isEntry ? <PackagePlus className="h-4 w-4" /> : <PackageMinus className="h-4 w-4" />}
                      </div>
                    </div>
                    
                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${isEntry ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          {isEntry ? 'Entrada' : 'Salida'}
                        </span>
                        <span className="text-xs font-mono font-medium text-slate-400">{mov.date}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{mov.productName}</h4>
                      <div className="mt-2 flex items-center justify-between">
                        <p className="text-xs text-slate-500">Por: <span className="font-semibold">{mov.userName}</span></p>
                        <p className={`text-sm font-mono font-bold ${isEntry ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {isEntry ? '+' : '-'}{mov.quantity} uds
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 p-4 bg-slate-50 text-center">
          <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
            Ver historial completo
          </button>
        </div>
      </div>
    </div>
  );
}
