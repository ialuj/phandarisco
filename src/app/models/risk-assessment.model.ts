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
}

export interface RiskAssessmentResponse {
  status: 'success' | 'error';
  classificacao: RiskLevel;
  recomendacao: string;
  message?: string;
}
