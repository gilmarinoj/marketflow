import { useState, useEffect } from 'react';
import { useForm, useFieldArray, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2, Save, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { customerService } from '../../../services/customer.service';
import { productService } from '../../../services/product.service';
import { employeeService } from '../../../services/employee.service';
import { shipperService } from '../../../services/shipper.service';
import type { Customer, Employee, Shipper } from '../../../types/order.types';
import type { Product } from '../../../types/product.types';

interface OrderFormValues {
  customer: string;
  shipper: string;
  employee: string;
  orderDetails: {
    product: string;
    quantity: number;
  }[];
}

const orderSchema = z.object({
  customer: z.string().min(1, 'Selecciona un cliente'),
  shipper: z.string().min(1, 'Selecciona un transportista'),
  employee: z.string().min(1, 'Selecciona un empleado'),
  orderDetails: z.array(z.object({
    product: z.string().min(1, 'Selecciona un producto'),
    quantity: z.preprocess((val) => Number(val), z.number().min(1, 'Mínimo 1 unidad')),
  })).min(1, 'Agrega al menos un producto'),
});

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: OrderFormValues) => Promise<void>;
}

export default function OrderModal({ isOpen, onClose, onSubmit }: OrderModalProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [shippers, setShippers] = useState<Shipper[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema) as any,
    defaultValues: {
      customer: '',
      employee: '',
      shipper: '',
      orderDetails: [{ product: '', quantity: 1 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'orderDetails',
  });

  useEffect(() => {
    if (isOpen) {
      const fetchData = async () => {
        try {
          const [custResp, prodResp, empResp, shipResp] = await Promise.all([
            customerService.getAll(1, 100),
            productService.getAll(1, 100),
            employeeService.getAll(1, 100),
            shipperService.getAll(1, 100),
          ]);
          setCustomers(custResp.data);
          setProducts(prodResp.data);
          setEmployees(empResp.data);
          setShippers(shipResp.data);
        } catch (err: unknown) {
          console.error('Error fetching data for order form:', err);
          toast.error('No se pudieron cargar todos los datos requeridos');
        }
      };
      fetchData();
      reset();
    }
  }, [isOpen, reset]);

  if (!isOpen) return null;

  const handleFormSubmit: SubmitHandler<OrderFormValues> = async (data) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      toast.success('Pedido creado correctamente');
      onClose();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al crear el pedido';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-sans">
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 font-sans"
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col font-sans">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50 font-sans">
          <div className="flex items-center gap-2 font-sans">
            <ShoppingCart className="h-5 w-5 text-indigo-600 font-sans" />
            <h3 className="text-lg font-bold text-slate-900 font-sans">Crear Nuevo Pedido</h3>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors font-sans"
          >
            <X className="h-5 w-5 font-sans" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex-1 overflow-y-auto p-6 space-y-6 font-sans">
          <div className="grid gap-6 sm:grid-cols-2 font-sans font-sans">
            <div className="sm:col-span-2 font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Cliente</label>
              <select
                {...register('customer')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.customer ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              >
                <option value="">Selecciona un cliente</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} - {c.city}</option>
                ))}
              </select>
              {errors.customer && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.customer.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 font-sans">Empleado (Responsable)</label>
              <select
                {...register('employee')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.employee ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              >
                <option value="">Selecciona un empleado</option>
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
                ))}
              </select>
              {errors.employee && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.employee.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 font-sans">Transportista (Envío)</label>
              <select
                {...register('shipper')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.shipper ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              >
                <option value="">Selecciona transportista</option>
                {shippers.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              {errors.shipper && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.shipper.message}</p>}
            </div>
          </div>

          <div className="space-y-4 font-sans">
            <div className="flex items-center justify-between font-sans">
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 font-sans">Detalle de Productos</h4>
              <button
                type="button"
                onClick={() => append({ product: '', quantity: 1 })}
                className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors font-sans"
              >
                <Plus className="h-4 w-4 font-sans" />
                Agregar Ítem
              </button>
            </div>

            <div className="space-y-3 font-sans">
              {fields.map((field, index) => (
                <div key={field.id} className="flex gap-3 items-start animate-in slide-in-from-right-4 duration-200 font-sans">
                  <div className="flex-1 font-sans">
                    <select
                      {...register(`orderDetails.${index}.product`)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 font-sans"
                    >
                      <option value="">Seleccionar Producto</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>{p.name} (${p.price})</option>
                      ))}
                    </select>
                  </div>
                  <div className="w-24 font-sans">
                    <input
                      {...register(`orderDetails.${index}.quantity`)}
                      type="number"
                      placeholder="Cant."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 font-sans"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    disabled={fields.length === 1}
                    className="mt-2 text-slate-300 hover:text-rose-500 transition-colors disabled:opacity-0 font-sans"
                  >
                    <Trash2 className="h-5 w-5 font-sans" />
                  </button>
                </div>
              ))}
              {errors.orderDetails && (
                <p className="text-xs font-medium text-red-500 font-sans">{errors.orderDetails.message}</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex gap-3 font-sans">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors font-sans"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:bg-slate-300 transition-all font-sans"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin font-sans" /> : <Save className="h-4 w-4 font-sans" />}
              Finalizar Pedido
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
