import { useState, memo } from 'react';
import { ShieldCheck, Plus, Loader2, Search, Trash2, Mail } from 'lucide-react';
import { useUsers, useUserMutations } from '../../../hooks/useSettings';
import UserModal from './UserModal';
import { UserRole } from '../../../types/auth.types';

export const UsersTab = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading } = useUsers();
  const { createUser, deleteUser } = useUserMutations();

  const users = data?.data || [];

  const handleCreateUser = async (data: any) => {
    await createUser(data);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 font-sans text-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-sans">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-sans">
            <ShieldCheck className="h-5 w-5 text-blue-600" />
            Usuarios del Sistema
          </h2>
          <p className="text-sm text-slate-500 font-sans">Gestiona los accesos y roles de tu equipo.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 font-sans"
        >
          <Plus className="h-4 w-4" />
          Nuevo Usuario
        </button>
      </div>

      <div className="relative font-sans">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar usuarios..."
          className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-sans"
        />
      </div>

      <div className="rounded-2xl border border-slate-100 overflow-hidden font-sans">
        <table className="w-full text-left font-sans">
          <thead className="bg-slate-50/50 border-b border-slate-100 font-sans">
            <tr>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-sans">Usuario</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-sans">Email</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-sans">Rol</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500 font-sans">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-sans">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center font-sans">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto" />
                </td>
              </tr>
            ) : users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors font-sans">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 font-sans">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs font-sans">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-900 font-sans">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-sans">
                    <div className="flex items-center gap-2 text-sm text-slate-600 font-sans">
                      <Mail className="h-3.5 w-3.5" />
                      {user.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-sans">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      user.role === UserRole.ADMIN ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-slate-50 text-slate-600 border border-slate-100'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-sans">
                    <button 
                      onClick={() => { if(window.confirm('¿Eliminar usuario?')) deleteUser(user.id); }}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all font-sans"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-400 text-sm font-sans">No hay usuarios registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <UserModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateUser} 
      />
    </div>
  );
});

UsersTab.displayName = 'UsersTab';
