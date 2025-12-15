import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Files, 
  Settings, 
  LogOut, 
  PlusCircle,
  Activity
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User | null;
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, activePage, onNavigate, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'library', label: 'Biblioteca de Modelos', icon: Files },
    { id: 'documents', label: 'Meus Documentos', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-10 shadow-sm">
      <div className="p-6 flex items-center gap-2 border-b border-slate-100">
        <div className="bg-primary-600 text-white p-1.5 rounded-lg">
          <Activity size={24} />
        </div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">DocSaúde</span>
      </div>

      <div className="p-4">
        <button 
          onClick={() => onNavigate('library')}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg font-medium"
        >
          <PlusCircle size={20} />
          Novo Documento
        </button>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activePage === item.id
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.crm_crp}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={18} />
          Sair
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;