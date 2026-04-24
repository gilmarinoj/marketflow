import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2, Save, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import type { CreateWarehouseDto } from '../../../types/order.types';

const warehouseSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  address: z.string().min(5, 'La dirección es obligatoria'),
});

type WarehouseFormValues = z.infer<typeof warehouseSchema>;

interface WarehouseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateWarehouseDto) => Promise<void>;
}

export default function WarehouseModal({ isOpen, onClose, onSubmit }: WarehouseModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WarehouseFormValues>({
    resolver: zodResolver(warehouseSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const handleFormSubmit = async (data: WarehouseFormValues) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      toast.success('Bodega creada exitosamente');
      handleClose();
    } catch (err: unknown) {
      console.error('Error creating warehouse:', err);
      toast.error('Error al crear la bodega');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={handleClose}
      ></div>

      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50">
          <div className="flex items-center gap-2 text-blue-600">
            <MapPin className="h-5 w-5" />
            <h3 className="text-lg font-bold text-slate-900">Nueva Bodega</h3>
          </div>
          <button 
            onClick={handleClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Nombre de la Bodega</label>
              <input
                {...register('name')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 ${
                  errors.name ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                placeholder="Ej: Bodega Central Sur"
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Dirección</label>
              <textarea
                {...register('address')}
                rows={3}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 ${
                  errors.address ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                placeholder="Dirección física completa..."
              ></textarea>
              {errors.address && <p className="mt-1 text-xs font-medium text-red-500">{errors.address.message}</p>}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-slate-300 transition-all"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Crear Bodega
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
