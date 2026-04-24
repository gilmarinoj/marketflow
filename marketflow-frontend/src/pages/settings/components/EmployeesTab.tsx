import { useState, memo } from 'react';
import { Briefcase, Plus, Loader2, Search, UserCog } from 'lucide-react';
import { useEmployees, useEmployeeMutations } from '../../../hooks/useSettings';
import EmployeeModal from './EmployeeModal';

export const EmployeesTab = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading } = useEmployees();
  const { mutateAsync: createEmployee } = useEmployeeMutations();
  
  const employees = data?.data || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300 font-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-sans">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-sans">
            <Briefcase className="h-5 w-5 text-blue-600" />
            Equipo de Trabajo
          </h2>
          <p className="text-sm text-slate-500 font-sans">Mantenimiento de empleados y roles operativos.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all font-sans"
        >
          <Plus className="h-4 w-4" />
          Nuevo Empleado
        </button>
      </div>

      <div className="relative font-sans">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar empleados..."
          className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white outline-none font-sans"
        />
      </div>

      <div className="rounded-2xl border border-slate-100 overflow-hidden font-sans">
        <table className="w-full text-left font-sans">
          <thead className="bg-slate-50/50 border-b border-slate-100 font-sans">
            <tr>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 font-sans">Nombre</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 font-sans">Cargo / Rol</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase text-slate-500 font-sans">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-sans">
            {isLoading ? (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto" />
                </td>
              </tr>
            ) : employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors font-sans">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs">
                        {emp.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-sans">{emp.role}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 rounded-lg transition-all">
                      <UserCog className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-slate-400 text-sm font-sans">No hay empleados registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <EmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={createEmployee} 
      />
    </div>
  );
});

EmployeesTab.displayName = 'EmployeesTab';
