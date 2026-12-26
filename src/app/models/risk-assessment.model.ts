import { SupportedLang } from '../i18n/translations';

export type RiskLevel = 'baixo' | 'médio' | 'alto';

export interface RiskAssessmentRequest {
  nomeCliente: string;
  telefoneWhatsapp: string;
  email: string;
  tipoNegocio: string;
  localizacao: string;
  ativo: string;
  perdaPotencial: string;
  historicoPerdas: string;
  disposicaoPagamento: string;
  idioma?: SupportedLang;
}

export interface RiskAssessmentResponse {
  status: 'success' | 'error';
  codigoRef?: string;
  classificacao: RiskLevel;
  recomendacao: string;
  message?: string;
}
