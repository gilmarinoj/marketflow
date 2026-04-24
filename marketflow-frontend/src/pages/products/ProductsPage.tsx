import { useState, memo, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Loader2, 
  ChevronLeft, 
  ChevronRight,
  Package,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { useProducts, useProductMutations } from '../../hooks/useProducts';
import type { Product, CreateProductDto } from '../../types/product.types';
import ProductModal from './components/ProductModal';

const ProductRow = memo(({ product, onEdit, onDelete }: { 
  product: Product; 
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
}) => (
  <tr className="group border-b border-slate-50 transition-colors hover:bg-slate-50/50 font-sans">
    <td className="px-6 py-4 text-sans">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <Package className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">{product.name}</p>
          <p className="text-xs text-slate-500 line-clamp-1">{product.description || 'Sin descripción'}</p>
        </div>
      </div>
    </td>
    <td className="px-6 py-4">
      <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600">
        {product.category.name}
      </span>
    </td>
    <td className="px-6 py-4 font-mono text-sm font-bold text-slate-700">
      ${product.price.toLocaleString()}
    </td>
    <td className="px-6 py-4">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-sm text-slate-600 font-bold">{product.unit} uds</span>
        {product.unit < 5 && (
          <span className="flex items-center gap-1 text-[10px] font-black text-rose-500 uppercase tracking-tighter">
            <AlertCircle className="h-2.5 w-2.5" /> Stock Bajo
          </span>
        )}
      </div>
    </td>
    <td className="px-6 py-4 text-right">
      <div className="flex justify-end gap-2">
        <button 
          onClick={() => onEdit(product)}
          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white hover:text-blue-600 hover:shadow-sm"
        >
          <Edit2 className="h-4 w-4" />
        </button>
        <button 
          onClick={() => onDelete(product.id)}
          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white hover:text-rose-600 hover:shadow-sm"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </td>
  </tr>
));

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { data, isLoading, isError } = useProducts(page, 8);
  const { createProduct, updateProduct, deleteProduct } = useProductMutations();

  const totalPages = data?.meta.lastPage || 1;

  const handleOpenCreate = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await deleteProduct(id);
        toast.success('Producto eliminado correctamente');
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Error al eliminar producto';
        toast.error(errorMessage);
      }
    }
  };

  const handleModalSubmit = async (formData: CreateProductDto) => {
    if (selectedProduct) {
      await updateProduct({ id: selectedProduct.id, data: formData });
    } else {
      await createProduct(formData);
    }
  };

  const filteredProducts = useMemo(() => {
    const products = data?.data || [];
    return products.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  if (isError) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4 text-rose-600">
        <AlertCircle className="h-12 w-12" />
        <p className="font-bold">Error al cargar los productos</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 font-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-sans">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans text-sans">Productos</h1>
          <p className="mt-1 text-slate-500">Gestiona tu catálogo de inventario.</p>
        </div>
        <button 
          onClick={handleOpenCreate}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-5 w-5" />
          Nuevo Producto
        </button>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
          <Filter className="h-4 w-4" />
          Filtros
        </button>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-slate-100 bg-slate-50/50 font-sans">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Producto</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Categoría</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Precio</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Stock</th>
                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
                    <p className="mt-2 text-sm text-slate-500">Cargando catálogo...</p>
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductRow 
                    key={product.id} 
                    product={product} 
                    onEdit={handleOpenEdit} 
                    onDelete={handleDelete} 
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                      <Search className="h-6 w-6" />
                    </div>
                    <p className="mt-4 text-sm font-medium text-slate-500">No se encontraron productos</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 bg-slate-50/30">
          <p className="text-sm text-slate-500">
            Página <span className="font-bold text-slate-900">{page}</span> de <span className="font-bold text-slate-900">{totalPages}</span>
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || isLoading}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || isLoading}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <ProductModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        product={selectedProduct}
      />
    </div>
  );
}
