import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2, Save, UserPlus, Phone, MapPin, Globe } from 'lucide-react';
import { toast } from 'sonner';

interface CustomerFormValues {
  name: string;
  contact: string;
  address: string;
  city: string;
  postalCode?: number;
  country: string;
}

const customerSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  contact: z.string().min(5, 'El contacto es obligatorio'),
  address: z.string().min(5, 'La dirección es obligatoria'),
  city: z.string().min(2, 'La ciudad es obligatoria'),
  postalCode: z.preprocess((val) => (val === '' || val === undefined ? undefined : Number(val)), z.number().optional()),
  country: z.string().min(2, 'El país es obligatorio'),
});

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CustomerFormValues) => Promise<void>;
}

export default function CustomerModal({ isOpen, onClose, onSubmit }: CustomerModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    // Casteamos el resolver para evitar conflictos internos de inferencia entre Zod y RHF
    resolver: zodResolver(customerSchema) as any,
    defaultValues: {
      name: '',
      contact: '',
      address: '',
      city: '',
      country: '',
    }
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const handleFormSubmit: SubmitHandler<CustomerFormValues> = async (data) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      toast.success('Cliente creado correctamente');
      handleClose();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error al guardar el cliente';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in font-sans" onClick={handleClose}></div>
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 font-sans">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50 font-sans">
          <div className="flex items-center gap-2 text-blue-600 font-sans">
            <UserPlus className="h-5 w-5 font-sans" />
            <h3 className="text-lg font-bold text-slate-900 font-sans">Nuevo Cliente</h3>
          </div>
          <button onClick={handleClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 transition-colors font-sans">
            <X className="h-5 w-5 font-sans" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-5 font-sans">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Nombre Completo / Empresa</label>
            <div className="relative font-sans">
              <UserPlus className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 font-sans" />
              <input
                {...register('name')}
                className={`block w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.name ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                placeholder="Ej: Inversiones Globales S.A."
              />
            </div>
            {errors.name && <p className="mt-1 text-xs text-red-500 font-medium font-sans">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Contacto</label>
            <div className="relative font-sans">
              <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 font-sans" />
              <input
                {...register('contact')}
                className={`block w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.contact ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                placeholder="Email o Teléfono"
              />
            </div>
            {errors.contact && <p className="mt-1 text-xs text-red-500 font-medium font-sans">{errors.contact.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Dirección</label>
            <div className="relative font-sans">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400 font-sans" />
              <textarea
                {...register('address')}
                rows={2}
                className={`block w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.address ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                placeholder="Calle, número..."
              ></textarea>
            </div>
            {errors.address && <p className="mt-1 text-xs text-red-500 font-medium font-sans">{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4 font-sans">
            <div className="font-sans">
              <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Ciudad</label>
              <input
                {...register('city')}
                className={`block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.city ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              />
            </div>
            <div className="font-sans">
              <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">País</label>
              <div className="relative font-sans">
                <Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 font-sans" />
                <input
                  {...register('country')}
                  className={`block w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                    errors.country ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4 font-sans">
            <button type="button" onClick={handleClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors font-sans">
              Cancelar
            </button>
            <button type="submit" disabled={isSubmitting} className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-slate-300 transition-all font-sans">
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin font-sans" /> : <Save className="h-4 w-4 font-sans" />}
              Guardar Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
