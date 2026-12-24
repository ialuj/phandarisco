export type RiskLevel = 'baixo' | 'médio' | 'alto';

export interface RiskAssessmentRequest {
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
