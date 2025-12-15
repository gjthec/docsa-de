import React from 'react';
import { Template, DocCategory } from '../types';
import { FilePlus, FileSignature, Brain, Activity } from 'lucide-react';

interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  const getIcon = () => {
    switch (template.category) {
      case DocCategory.MEDICAL: return <Activity className="text-emerald-500" />;
      case DocCategory.PSYCHOLOGICAL: return <Brain className="text-purple-500" />;
      default: return <FileSignature className="text-blue-500" />;
    }
  };

  const getBadgeColor = () => {
    switch (template.category) {
      case DocCategory.MEDICAL: return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case DocCategory.PSYCHOLOGICAL: return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full" onClick={() => onSelect(template)}>
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 rounded-lg bg-slate-50 group-hover:bg-slate-100 transition-colors">
          {getIcon()}
        </div>
        <span className={`text-xs px-2 py-1 rounded-full border ${getBadgeColor()}`}>
          {template.category}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">
        {template.title}
      </h3>
      
      <p className="text-slate-500 text-sm mb-4 flex-1 line-clamp-3">
        {template.description}
      </p>

      <div className="flex flex-wrap gap-1 mt-auto">
        {template.tags.map(tag => (
          <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
            #{tag}
          </span>
        ))}
      </div>
      
      <button className="mt-4 w-full py-2 bg-slate-50 hover:bg-primary-50 text-slate-600 hover:text-primary-600 border border-slate-200 hover:border-primary-200 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2">
        <FilePlus size={16} />
        Usar Modelo
      </button>
    </div>
  );
};

export default TemplateCard;