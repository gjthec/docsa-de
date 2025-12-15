import React, { useState } from 'react';
import { User, AuthState, Template } from './types';
import { MOCK_USER, MOCK_TEMPLATES, INITIAL_DOCUMENTS } from './constants';
import Sidebar from './components/Sidebar';
import TemplateCard from './components/TemplateCard';
import Editor from './pages/Editor';
import { 
  Search, 
  Filter, 
  Clock, 
  FileCheck,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    user: null
  });

  const [activePage, setActivePage] = useState('dashboard');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // Simple Mock Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuth({ isAuthenticated: true, user: MOCK_USER });
  };

  const filteredTemplates = MOCK_TEMPLATES.filter(t => 
    (selectedCategory === 'Todos' || t.category === selectedCategory) &&
    (t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     t.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  // --- Views ---

  const renderLogin = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-primary-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/50">
        <div className="text-center mb-8">
          <div className="bg-primary-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-200">
            <TrendingUp size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Bem-vindo ao DocSaúde</h1>
          <p className="text-slate-500 mt-2">Plataforma inteligente para profissionais de saúde</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">E-mail Profissional</label>
            <input type="email" defaultValue="demo@docsaude.com" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
            <input type="password" defaultValue="password" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-primary-200">
            Entrar no Sistema
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-6">
          Ambiente Seguro &bull; Em conformidade com LGPD
        </p>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white shadow-lg shadow-primary-100">
          <h3 className="text-primary-100 text-sm font-medium mb-1">Documentos Gerados (Mês)</h3>
          <p className="text-3xl font-bold">124</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-primary-100 bg-white/10 w-fit px-2 py-1 rounded">
            <TrendingUp size={12} />
            +12% vs mês anterior
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 text-sm font-medium mb-1">Pendentes de Assinatura</h3>
          <p className="text-3xl font-bold text-slate-800">3</p>
           <div className="mt-4 flex items-center gap-2 text-xs text-orange-600 bg-orange-50 w-fit px-2 py-1 rounded border border-orange-100">
            <AlertCircle size={12} />
            Ação necessária
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 text-sm font-medium mb-1">Modelos Favoritos</h3>
          <p className="text-3xl font-bold text-slate-800">8</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            Acesso rápido
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-4">Recentes</h2>
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold">
              <tr>
                <th className="px-6 py-4">Paciente</th>
                <th className="px-6 py-4">Tipo</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INITIAL_DOCUMENTS.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{doc.patientName}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{MOCK_TEMPLATES.find(t => t.id === doc.templateId)?.title}</td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock size={14} />
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      doc.status === 'Signed' ? 'bg-green-50 text-green-700 border-green-200' : 
                      doc.status === 'Finalized' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {doc.status === 'Signed' ? 'Assinado' : doc.status === 'Finalized' ? 'Finalizado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">Ver</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderLibrary = () => (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar modelos, laudos, receitas..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
          {['Todos', 'Médico', 'Psicológico', 'Multiprofissional'].map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat 
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
        {filteredTemplates.map(template => (
          <TemplateCard 
            key={template.id} 
            template={template} 
            onSelect={(t) => setSelectedTemplate(t)} 
          />
        ))}
      </div>
    </div>
  );

  // --- Main Logic ---

  if (!auth.isAuthenticated) return renderLogin();

  if (selectedTemplate && auth.user) {
    return (
      <div className="h-screen bg-slate-50 p-4">
        <Editor 
          template={selectedTemplate} 
          user={auth.user} 
          onBack={() => setSelectedTemplate(null)}
          onSave={(doc) => {
            console.log('Saved:', doc);
            alert('Documento salvo com sucesso!');
            setSelectedTemplate(null);
            setActivePage('documents');
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        user={auth.user} 
        activePage={activePage} 
        onNavigate={setActivePage}
        onLogout={() => setAuth({ isAuthenticated: false, user: null })}
      />
      
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {activePage === 'dashboard' && 'Visão Geral'}
              {activePage === 'library' && 'Biblioteca de Modelos'}
              {activePage === 'documents' && 'Meus Documentos'}
            </h1>
            <p className="text-slate-500 mt-1">
              {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
          <div className="flex items-center gap-3">
             {/* Header actions if needed */}
          </div>
        </header>

        {activePage === 'dashboard' && renderDashboard()}
        {activePage === 'library' && renderLibrary()}
        {activePage === 'documents' && (
           <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
             <FileCheck size={48} className="mx-auto text-slate-300 mb-4" />
             <h3 className="text-lg font-medium text-slate-700">Arquivo de Documentos</h3>
             <p className="text-slate-500">Selecione "Biblioteca" para criar um novo documento.</p>
           </div>
        )}
      </main>
    </div>
  );
};

export default App;