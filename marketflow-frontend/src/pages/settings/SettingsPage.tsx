import { useState } from 'react';
import { Truck, Briefcase, Settings2, ShieldCheck } from 'lucide-react';
import { UsersTab } from './components/UsersTab';
import { SuppliersTab } from './components/SuppliersTab';
import { EmployeesTab } from './components/EmployeesTab';
import { ShippersTab } from './components/ShippersTab';

type TabKey = 'users' | 'suppliers' | 'employees' | 'shippers';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('users');

  const tabs = [
    { id: 'users', label: 'Usuarios y Accesos', icon: ShieldCheck, description: 'Administra quién tiene acceso al sistema' },
    { id: 'suppliers', label: 'Proveedores', icon: Truck, description: 'Directorio de empresas suministradoras' },
    { id: 'employees', label: 'Empleados', icon: Briefcase, description: 'Personal interno y roles operativos' },
    { id: 'shippers', label: 'Transportistas', icon: Settings2, description: 'Métodos y empresas de envío' },
  ] as const;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'users': return <UsersTab />;
      case 'suppliers': return <SuppliersTab />;
      case 'employees': return <EmployeesTab />;
      case 'shippers': return <ShippersTab />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans text-sans">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight text-sans font-sans">Configuración</h1>
          <p className="mt-1 text-slate-500 font-sans">Administración general de los catálogos base del sistema.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Menú Lateral de Configuración */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <nav className="flex flex-col space-y-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabKey)}
                  className={`flex flex-col items-start gap-1 p-4 rounded-2xl text-left transition-all duration-200 ${
                    isActive 
                      ? 'bg-white shadow-sm border border-blue-100 ring-1 ring-blue-500/10' 
                      : 'border border-transparent hover:bg-slate-200/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <tab.icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span className={`text-sm font-bold ${isActive ? 'text-blue-600' : 'text-slate-600'}`}>
                      {tab.label}
                    </span>
                  </div>
                  <span className={`text-xs ${isActive ? 'text-blue-600/70' : 'text-slate-400'}`}>
                    {tab.description}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Área de Contenido Principal */}
        <main className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm shadow-slate-200/50 min-h-[500px] p-8">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}
