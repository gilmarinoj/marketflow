import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2, Save, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { UserRole, type UserRoleType } from '../../../types/auth.types';

const userSchema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  gender: z.enum(['male', 'female']),
  role: z.enum([UserRole.ADMIN, UserRole.USER]),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type UserFormValues = z.infer<typeof userSchema>;

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UserFormValues) => Promise<any>;
}

export default function UserModal({ isOpen, onClose, onSubmit }: UserModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: '',
      email: '',
      gender: 'male',
      role: UserRole.USER as UserRoleType,
      password: '',
    }
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const handleFormSubmit: SubmitHandler<UserFormValues> = async (data) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      toast.success('Usuario creado correctamente');
      handleClose();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al crear usuario';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={handleClose}></div>
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 font-sans">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50 font-sans">
          <div className="flex items-center gap-2 text-blue-600 font-sans">
            <UserIcon className="h-5 w-5" />
            <h3 className="text-lg font-bold text-slate-900 font-sans">Nuevo Usuario</h3>
          </div>
          <button onClick={handleClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 transition-colors font-sans">
            <X className="h-5 w-5 font-sans" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4 font-sans">
          <div className="font-sans">
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Nombre Completo</label>
            <input {...register('name')} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-sans" />
            {errors.name && <p className="mt-1 text-xs text-red-500 font-medium font-sans">{errors.name.message}</p>}
          </div>

          <div className="font-sans">
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Correo Electrónico</label>
            <input {...register('email')} type="email" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-sans" />
            {errors.email && <p className="mt-1 text-xs text-red-500 font-medium font-sans">{errors.email.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4 font-sans">
            <div className="font-sans">
              <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Género</label>
              <select {...register('gender')} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none font-sans">
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
              </select>
            </div>
            <div className="font-sans">
              <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Rol</label>
              <select {...register('role')} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none font-sans">
                <option value={UserRole.USER}>Usuario</option>
                <option value={UserRole.ADMIN}>Administrador</option>
              </select>
            </div>
          </div>

          <div className="font-sans">
            <label className="block text-sm font-semibold text-slate-700 mb-1 font-sans">Contraseña Temporal</label>
            <input {...register('password')} type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-sans" />
            {errors.password && <p className="mt-1 text-xs text-red-500 font-medium font-sans">{errors.password.message}</p>}
          </div>

          <div className="flex gap-3 pt-4 font-sans">
            <button type="button" onClick={handleClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors font-sans">
              Cancelar
            </button>
            <button type="submit" disabled={isSubmitting} className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-slate-300 transition-all font-sans">
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin font-sans" /> : <Save className="h-4 w-4 font-sans" />}
              Crear Usuario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
