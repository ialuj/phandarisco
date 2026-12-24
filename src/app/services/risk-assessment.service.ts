import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RiskAssessmentRequest, RiskAssessmentResponse } from '../models/risk-assessment.model';

@Injectable({
  providedIn: 'root',
})
export class RiskAssessmentService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = environment.appsScriptUrl;

  /**
   * Envia os dados do formulário ao Google Apps Script.
   * Usa text/plain para evitar preflight CORS (OPTIONS) que o Apps Script não suporta.
   */
  submitAssessment(payload: RiskAssessmentRequest): Observable<RiskAssessmentResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/plain;charset=utf-8',
    });

    return this.http.post<RiskAssessmentResponse>(this.endpoint, JSON.stringify(payload), {
      headers,
    });
  }
}
