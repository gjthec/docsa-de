import React, { useState, useEffect } from 'react';
import { Template, User } from '../types';
import { suggestClinicalContent } from '../services/geminiService';
import { 
  ArrowLeft, 
  Save, 
  Printer, 
  Sparkles, 
  Loader2, 
  CheckCircle,
  FileText
} from 'lucide-react';

interface EditorProps {
  template: Template;
  user: User;
  onBack: () => void;
  onSave: (doc: any) => void;
}

const Editor: React.FC<EditorProps> = ({ template, user, onBack, onSave }) => {
  const [patientName, setPatientName] = useState('');
  const [patientDocument, setPatientDocument] = useState('');
  const [cid, setCid] = useState('');
  const [content, setContent] = useState(template.contentStructure);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  // Simple substitution for preview
  const getProcessedContent = () => {
    let processed = content;
    processed = processed.replace(/{{patientName}}/g, patientName || '[NOME DO PACIENTE]');
    processed = processed.replace(/{{patientDocument}}/g, patientDocument || '[CPF]');
    processed = processed.replace(/{{cid}}/g, cid || '[CID]');
    processed = processed.replace(/{{days}}/g, '___'); 
    return processed;
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    const suggestion = await suggestClinicalContent(aiPrompt, template.title);
    setContent(prev => prev + '\n\n' + suggestion);
    setIsGenerating(false);
    setShowAiModal(false);
    setAiPrompt('');
  };

  const handlePrint = () => {
    // Simulate PDF generation/Printing
    const printWindow = window.open('', '', 'width=800,height=600');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${template.title} - ${patientName}</title>
            <style>
              body { font-family: 'Helvetica', sans-serif; padding: 40px; line-height: 1.6; color: #333; }
              .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
              .header h1 { margin: 0; font-size: 24px; }
              .header p { margin: 5px 0 0; color: #666; }
              .content { white-space: pre-wrap; margin-bottom: 50px; }
              .footer { text-align: center; margin-top: 100px; border-top: 1px solid #ccc; padding-top: 20px; }
              .signature-line { width: 200px; margin: 0 auto 10px; border-top: 1px solid #000; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>${template.title}</h1>
              <p>Dr(a). ${user.name} - ${user.crm_crp}</p>
            </div>
            <div class="content">
              ${getProcessedContent()}
            </div>
            <div class="footer">
              <div class="signature-line"></div>
              <p>${user.name}</p>
              <p>${user.crm_crp}</p>
              <p>Documento gerado digitalmente via DocSaúde em ${new Date().toLocaleDateString()}</p>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="font-bold text-slate-800">{template.title}</h2>
            <p className="text-xs text-slate-500">Editando novo documento</p>
          </div>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => setShowAiModal(!showAiModal)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg text-sm font-medium transition-colors border border-purple-200"
          >
            <Sparkles size={16} />
            Assistente IA
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors border border-slate-300"
          >
            <Printer size={16} />
            Imprimir / PDF
          </button>
          <button 
            onClick={() => onSave({ templateId: template.id, patientName, content, status: 'Draft' })}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <Save size={16} />
            Salvar
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Form Fields */}
        <div className="w-1/3 p-6 border-r border-slate-200 overflow-y-auto bg-slate-50">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle size={18} className="text-primary-600" />
            Dados do Paciente
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
              <input 
                type="text" 
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                placeholder="Ex: João da Silva"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">CPF (Opcional)</label>
              <input 
                type="text" 
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                placeholder="000.000.000-00"
                value={patientDocument}
                onChange={(e) => setPatientDocument(e.target.value)}
              />
            </div>

            {template.category === 'Médico' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CID-10 (Opcional)</label>
                <input 
                  type="text" 
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  placeholder="Ex: J00"
                  value={cid}
                  onChange={(e) => setCid(e.target.value)}
                />
              </div>
            )}
            
            <div className="pt-4 border-t border-slate-200 mt-6">
              <h3 className="font-semibold text-slate-800 mb-2">Informações do Profissional</h3>
              <div className="bg-white p-3 rounded border border-slate-200 text-sm text-slate-600">
                <p><strong>{user.name}</strong></p>
                <p>{user.crm_crp}</p>
                <p className="text-xs text-slate-400 mt-1">Assinatura Digital Habilitada</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Editor */}
        <div className="flex-1 p-8 bg-slate-100 overflow-y-auto relative">
          
          {/* AI Modal Popover */}
          {showAiModal && (
            <div className="absolute top-4 left-4 right-4 z-10 bg-white p-4 rounded-xl shadow-xl border border-purple-100 animate-in fade-in slide-in-from-top-4">
              <h4 className="text-sm font-bold text-purple-800 mb-2 flex items-center gap-2">
                <Sparkles size={14} /> 
                Assistente de Redação Clínica
              </h4>
              <textarea
                className="w-full p-3 border border-slate-200 rounded-lg text-sm mb-3 focus:ring-2 focus:ring-purple-500 outline-none"
                rows={3}
                placeholder="Descreva o caso clínico, sintomas ou objetivo do documento para a IA sugerir o texto..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
              />
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => setShowAiModal(false)}
                  className="px-3 py-1.5 text-slate-500 text-sm hover:bg-slate-100 rounded"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleAiGenerate}
                  disabled={!aiPrompt || isGenerating}
                  className="px-3 py-1.5 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2"
                >
                  {isGenerating ? <Loader2 className="animate-spin" size={14} /> : null}
                  Gerar Sugestão
                </button>
              </div>
            </div>
          )}

          {/* Paper Simulation */}
          <div className="max-w-3xl mx-auto bg-white shadow-md min-h-[800px] p-12 relative">
             {/* Preview Placeholders */}
             <div className="mb-8 text-center border-b pb-4 border-slate-800">
                <h1 className="text-2xl font-bold uppercase tracking-wide text-slate-900">{template.title}</h1>
             </div>

             <div className="mb-6 space-y-2 font-mono text-sm bg-yellow-50 p-4 border border-yellow-100 rounded text-slate-600 print:hidden">
               <p><span className="font-bold">Paciente:</span> {patientName || '[Nome]'}</p>
               <p><span className="font-bold">Data:</span> {new Date().toLocaleDateString()}</p>
             </div>

             <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Conteúdo do Documento</label>
             <textarea
              className="w-full h-[500px] resize-none outline-none text-slate-800 leading-relaxed p-2 border border-transparent hover:border-slate-100 focus:border-primary-200 rounded transition-colors"
              value={content}
              onChange={(e) => setContent(e.target.value)}
             />

             <div className="mt-12 pt-8 text-center">
                <div className="w-64 mx-auto border-t border-slate-800 pt-2">
                  <p className="font-bold text-slate-900">{user.name}</p>
                  <p className="text-slate-600 text-sm">{user.crm_crp}</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;