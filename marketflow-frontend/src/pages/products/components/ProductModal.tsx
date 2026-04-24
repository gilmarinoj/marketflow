import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import type { Product, Category, Supplier } from '../../../types/product.types';
import { categoryService } from '../../../services/category.service';
import { supplierService } from '../../../services/supplier.service';

interface ProductFormValues {
  name: string;
  description?: string;
  price: number;
  unit: number;
  category: string;
  supplier: string;
}

const productSchema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres'),
  description: z.string().optional(),
  price: z.preprocess((val) => Number(val), z.number().min(0.01, 'Precio debe ser mayor a 0')),
  unit: z.preprocess((val) => Number(val), z.number().min(0, 'Stock no puede ser negativo')),
  category: z.string().min(1, 'Selecciona una categoría'),
  supplier: z.string().min(1, 'Selecciona un proveedor'),
});

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductFormValues) => Promise<void>;
  product?: Product | null;
}

export default function ProductModal({ isOpen, onClose, onSubmit, product }: ProductModalProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      unit: 0,
      category: '',
      supplier: '',
    }
  });

  useEffect(() => {
    if (isOpen) {
      Promise.all([
        categoryService.getAll(),
        supplierService.getAll()
      ]).then(([cats, sups]) => {
        setCategories(cats);
        setSuppliers(sups);
      }).catch(console.error);
      
      if (product) {
        reset({
          name: product.name,
          description: product.description || '',
          price: product.price,
          unit: product.unit,
          category: typeof product.category === 'object' ? product.category.id : product.category,
          supplier: typeof product.supplier === 'object' ? product.supplier.id : product.supplier,
        });
      } else {
        reset({
          name: '',
          description: '',
          price: 0,
          unit: 0,
          category: '',
          supplier: '',
        });
      }
    }
  }, [isOpen, product, reset]);

  if (!isOpen) return null;

  const handleFormSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    setIsLoading(true);
    try {
      await onSubmit(data);
      toast.success(product ? 'Producto actualizado correctamente' : 'Producto creado correctamente');
      onClose();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Ocurrió un error al guardar el producto';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 font-sans"
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-200 font-sans">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50 font-sans">
          <h3 className="text-lg font-bold text-slate-900 font-sans">
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h3>
          <button 
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors font-sans"
          >
            <X className="h-5 w-5 font-sans" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4 font-sans">
          <div className="grid gap-4 sm:grid-cols-2 font-sans font-sans">
            <div className="sm:col-span-2 font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Nombre del Producto</label>
              <input
                {...register('name')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.name ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                placeholder="Ej: iPhone 15 Pro"
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.name.message}</p>}
            </div>

            <div className="sm:col-span-2 font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Descripción (Opcional)</label>
              <textarea
                {...register('description')}
                rows={2}
                className="mt-1 block w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans focus:ring-blue-100 focus:border-blue-500"
                placeholder="Breve descripción..."
              ></textarea>
            </div>

            <div className="font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Precio ($)</label>
              <input
                {...register('price')}
                type="number"
                step="0.01"
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.price ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              />
              {errors.price && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.price.message}</p>}
            </div>

            <div className="font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Stock Inicial</label>
              <input
                {...register('unit')}
                type="number"
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.unit ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              />
              {errors.unit && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.unit.message}</p>}
            </div>

            <div className="sm:col-span-2 font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Categoría</label>
              <select
                {...register('category')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.category ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              >
                <option value="">Selecciona una categoría</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.category.message}</p>}
            </div>

            <div className="sm:col-span-2 font-sans">
              <label className="block text-sm font-semibold text-slate-700 font-sans">Proveedor</label>
              <select
                {...register('supplier')}
                className={`mt-1 block w-full rounded-xl border px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 font-sans ${
                  errors.supplier ? 'border-red-300 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
              >
                <option value="">Selecciona un proveedor</option>
                {suppliers.map((sup) => (
                  <option key={sup.id} value={sup.id}>{sup.name}</option>
                ))}
              </select>
              {errors.supplier && <p className="mt-1 text-xs font-medium text-red-500 font-sans">{errors.supplier.message}</p>}
            </div>
          </div>

          <div className="mt-8 flex gap-3 font-sans font-sans">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors font-sans"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-slate-300 transition-all font-sans"
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin font-sans" /> : <Save className="h-4 w-4 font-sans" />}
              {product ? 'Actualizar' : 'Guardar Producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
