import { DocCategory, Template, User, UserRole } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Dr. Roberto Silva',
  email: 'roberto@docsaude.com',
  role: UserRole.MEDIC,
  crm_crp: 'CRM-SP 123456',
};

export const MOCK_TEMPLATES: Template[] = [
  {
    id: 't1',
    title: 'Atestado Médico Padrão',
    category: DocCategory.MEDICAL,
    description: 'Atestado simples para afastamento do trabalho ou atividades.',
    contentStructure: 'Atesto para os devidos fins que o(a) Sr(a). {{patientName}}, inscrito(a) no CPF {{patientDocument}}, foi atendido(a) nesta data e necessita de {{days}} dias de repouso por motivo de doença (CID {{cid}}).',
    tags: ['Atestado', 'Afastamento', 'Simples']
  },
  {
    id: 't2',
    title: 'Prescrição Médica',
    category: DocCategory.MEDICAL,
    description: 'Modelo de receita simples e controlada.',
    contentStructure: 'Uso Oral:\n1. Dipirona Sódica 500mg ------ 1 cx\n   Tomar 1 comprimido a cada 6 horas em caso de dor ou febre.\n\n2. Cefalexina 500mg ------ 1 cx\n   Tomar 1 comprimido a cada 12 horas por 7 dias.',
    tags: ['Receita', 'Medicamentos']
  },
  {
    id: 't3',
    title: 'Laudo Psicológico',
    category: DocCategory.PSYCHOLOGICAL,
    description: 'Laudo descritivo para avaliação psicológica.',
    contentStructure: '1. IDENTIFICAÇÃO\nPaciente: {{patientName}}\nSolicitante: Dr. Fulano\n\n2. DESCRIÇÃO DA DEMANDA\nO paciente compareceu para avaliação devido a queixas de ansiedade generalizada...\n\n3. PROCEDIMENTO\nForam realizadas 5 sessões de anamnese e aplicação de testes...',
    tags: ['Laudo', 'Avaliação', 'Psicologia']
  },
  {
    id: 't4',
    title: 'Evolução Clínica (SOAP)',
    category: DocCategory.MULTIPROFESSIONAL,
    description: 'Registro de evolução diária no formato Subjetivo, Objetivo, Avaliação e Plano.',
    contentStructure: 'S (Subjetivo): Paciente relata melhora na dor abdominal.\nO (Objetivo): PA 120/80 mmHg, FC 80 bpm. Abdomen flácido, indolor à palpação profunda.\nA (Avaliação): Quadro de gastrite em remissão.\nP (Plano): Manter medicação e dieta leve.',
    tags: ['Evolução', 'SOAP', 'Diário']
  },
  {
    id: 't5',
    title: 'Termo de Consentimento Livre e Esclarecido',
    category: DocCategory.MEDICAL,
    description: 'Termo para procedimentos invasivos ou tratamentos específicos.',
    contentStructure: 'Eu, {{patientName}}, declaro que fui devidamente informado(a) pelo Dr(a). Roberto Silva sobre os riscos e benefícios do procedimento...',
    tags: ['Legal', 'Consentimento', 'Termo']
  }
];

export const INITIAL_DOCUMENTS = [
  {
    id: 'd1',
    templateId: 't1',
    patientName: 'Maria Oliveira',
    createdAt: '2023-10-25T14:30:00Z',
    updatedAt: '2023-10-25T14:35:00Z',
    status: 'Signed',
    content: 'Atesto para os devidos fins que o(a) Sr(a). Maria Oliveira...'
  },
  {
    id: 'd2',
    templateId: 't4',
    patientName: 'João Santos',
    createdAt: '2023-10-26T09:00:00Z',
    updatedAt: '2023-10-26T09:15:00Z',
    status: 'Finalized',
    content: 'S: Paciente refere insônia...'
  }
];