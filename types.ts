export enum UserRole {
  MEDIC = 'Médico',
  PSYCHOLOGIST = 'Psicólogo',
  ADMIN = 'Administrador'
}

export enum DocCategory {
  MEDICAL = 'Médico',
  PSYCHOLOGICAL = 'Psicológico',
  MULTIPROFESSIONAL = 'Multiprofissional'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  crm_crp?: string;
  signatureUrl?: string;
}

export interface Template {
  id: string;
  title: string;
  category: DocCategory;
  description: string;
  contentStructure: string; // Base content with placeholders
  tags: string[];
}

export interface DocumentData {
  id: string;
  templateId: string;
  patientName: string;
  patientDocument?: string; // CPF
  cid?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  status: 'Draft' | 'Finalized' | 'Signed';
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}