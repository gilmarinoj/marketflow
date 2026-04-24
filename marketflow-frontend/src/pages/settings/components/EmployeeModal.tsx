import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2, Save, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

const employeeSchema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres'),
  role: z.string().min(2, 'Define un cargo o rol'),
});

type EmployeeFormValues = z.infer<typeof employeeSchema>;

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: EmployeeFormValues) => Promise<void>;
}

export default function EmployeeModal({ isOpen, onClose, onSubmit }: EmployeeModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const handleFormSubmit = async (data: EmployeeFormValues) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      toast.success('Empleado registrado correctamente');
      handleClose();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al registrar empleado';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={handleClose}></div>
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50 font-sans">
          <div className="flex items-center gap-2 text-blue-600 font-sans">
            <Briefcase className="h-5 w-5" />
            <h3 className="text-lg font-bold text-slate-900 font-sans">Nuevo Empleado</h3>
          </div>
          <button onClick={handleClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4 font-sans text-sans">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Nombre Completo</label>
            <input {...register('name')} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-sans" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Cargo / Rol</label>
            <input {...register('role')} placeholder="Ej: Gerente de Almacén" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-sans" />
            {errors.role && <p className="mt-1 text-xs text-red-500">{errors.role.message}</p>}
          </div>

          <div className="flex gap-3 pt-4 font-sans">
            <button type="button" onClick={handleClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors font-sans">
              Cancelar
            </button>
            <button type="submit" disabled={isSubmitting} className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-slate-300 transition-all font-sans">
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin font-sans" /> : <Save className="h-4 w-4 font-sans" />}
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
