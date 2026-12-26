import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RiskAssessmentService } from './services/risk-assessment.service';
import {
  RiskAssessmentRequest,
  RiskAssessmentResponse,
  RiskLevel,
} from './models/risk-assessment.model';
import { environment } from '../environments/environment';
import { I18nService } from './services/i18n.service';

type FieldName = Exclude<keyof RiskAssessmentRequest, 'idioma'>;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
})
export class AppComponent {
  private readonly assessmentService = inject(RiskAssessmentService);
  readonly i18n = inject(I18nService);
  readonly t = this.i18n.t;

  // Estado do menu hambúrguer mobile
  readonly mobileMenuOpen = signal(false);

  // Opções dos campos select reativas ao idioma
  readonly tiposNegocio = computed(() => this.t().form.options.tiposNegocio);
  readonly faixasPerdaPotencial = computed(() => this.t().form.options.faixasPerda);
  readonly faixasPagamentoAnual = computed(() => this.t().form.options.faixasPagamento);

  // Dados de contato vindos do environment
  readonly whatsappNumber = environment.whatsappNumber;
  readonly whatsappDisplay = environment.whatsappDisplay;
  readonly contactEmail = environment.contactEmail;

  // Estado do formulário via Signals
  readonly formData = signal<Record<FieldName, string>>({
    nomeCliente: '',
    telefoneWhatsapp: '',
    email: '',
    tipoNegocio: '',
    localizacao: '',
    ativo: '',
    perdaPotencial: '',
    historicoPerdas: '',
    disposicaoPagamento: '',
  });

  // Controle de campos tocados para exibir erros em tempo real
  readonly touched = signal<Record<FieldName, boolean>>({
    nomeCliente: false,
    telefoneWhatsapp: false,
    email: false,
    tipoNegocio: false,
    localizacao: false,
    ativo: false,
    perdaPotencial: false,
    historicoPerdas: false,
    disposicaoPagamento: false,
  });

  // Estados de requisição e resposta
  readonly isSubmitting = signal(false);
  readonly submitSuccess = signal(false);
  private readonly hasSubmitError = signal(false);
  readonly submitError = computed(() =>
    this.hasSubmitError() ? this.t().form.errors.networkError : null,
  );
  readonly aiResult = signal<RiskAssessmentResponse | null>(null);

  // Links B2B reativos à troca de idioma
  readonly whatsappPartnerUrl = computed(
    () =>
      `https://wa.me/${environment.whatsappNumber}?text=${encodeURIComponent(this.t().partners.whatsappText)}`,
  );

  readonly emailPartnerUrl = computed(
    () =>
      `mailto:${environment.contactEmail}?subject=${encodeURIComponent(this.t().partners.emailSubject)}&body=${encodeURIComponent(this.t().partners.emailBody)}`,
  );

  // Validação em tempo real no idioma ativo
  readonly errors = computed<Partial<Record<FieldName, string>>>(() => {
    const data = this.formData();
    const errText = this.t().form.errors;
    const errs: Partial<Record<FieldName, string>> = {};

    if (!data.nomeCliente.trim()) {
      errs.nomeCliente = errText.nomeRequired;
    } else if (data.nomeCliente.trim().length < 2) {
      errs.nomeCliente = errText.nomeMin;
    }

    const digits = data.telefoneWhatsapp.replace(/\D/g, '');
    if (!data.telefoneWhatsapp.trim()) {
      errs.telefoneWhatsapp = errText.phoneRequired;
    } else if (digits.length < 9) {
      errs.telefoneWhatsapp = errText.phoneInvalid;
    }

    // E-mail é opcional: só valida se preenchido
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errs.email = errText.emailInvalid;
    }

    if (!data.tipoNegocio) {
      errs.tipoNegocio = errText.tipoRequired;
    }
    if (!data.localizacao.trim()) {
      errs.localizacao = errText.localRequired;
    } else if (data.localizacao.trim().length < 3) {
      errs.localizacao = errText.localMin;
    }
    if (!data.ativo.trim()) {
      errs.ativo = errText.ativoRequired;
    } else if (data.ativo.trim().length < 3) {
      errs.ativo = errText.ativoMin;
    }
    if (!data.perdaPotencial) {
      errs.perdaPotencial = errText.perdaRequired;
    }
    if (!data.historicoPerdas.trim()) {
      errs.historicoPerdas = errText.historicoRequired;
    }
    if (!data.disposicaoPagamento) {
      errs.disposicaoPagamento = errText.pagamentoRequired;
    }

    return errs;
  });

  readonly isFormValid = computed(() => Object.keys(this.errors()).length === 0);

  // Conta quantos dos 8 campos obrigatórios estão preenchidos corretamente
  readonly completedFieldsCount = computed(() => {
    const data = this.formData();
    let count = 0;
    if (data.nomeCliente.trim().length >= 2) count++;
    if (data.telefoneWhatsapp.replace(/\D/g, '').length >= 9) count++;
    if (data.tipoNegocio) count++;
    if (data.localizacao.trim().length >= 3) count++;
    if (data.ativo.trim().length >= 3) count++;
    if (data.perdaPotencial) count++;
    if (data.historicoPerdas.trim().length > 0) count++;
    if (data.disposicaoPagamento) count++;
    return count;
  });

  // Percentual da barra de progresso (0% a 100%)
  readonly progressPercent = computed(() => Math.round((this.completedFieldsCount() / 8) * 100));

  // Texto completo do formulário + resultado da IA no idioma ativo
  private readonly assessmentSummaryText = computed(() => {
    const data = this.formData();
    const result = this.aiResult();
    if (!result) return '';

    const tr = this.t();
    const fields = tr.form.fields;
    const nivelLabel = tr.result.levels[result.classificacao].toUpperCase();
    const intro = tr.result.summaryIntro.replace('{nome}', data.nomeCliente);

    const lines = [
      intro,
      '',
      ...(result.codigoRef ? [`• Ref: ${result.codigoRef}`] : []),
      `• ${fields.nomeCliente.label}: ${data.nomeCliente}`,
      `• ${fields.telefoneWhatsapp.label}: ${data.telefoneWhatsapp}`,
      `• ${fields.email.label}: ${data.email.trim() || tr.result.notProvided}`,
      `• ${fields.tipoNegocio.label}: ${data.tipoNegocio}`,
      `• ${fields.localizacao.label}: ${data.localizacao}`,
      `• ${fields.ativo.label}: ${data.ativo}`,
      `• ${fields.perdaPotencial.label}: ${data.perdaPotencial}`,
      `• ${fields.historicoPerdas.label}: ${data.historicoPerdas}`,
      `• ${fields.disposicaoPagamento.label}: ${data.disposicaoPagamento}`,
      '',
      `• ${tr.result.riskPrefix} ${nivelLabel}`,
      `• ${result.recomendacao}`,
      '',
      tr.result.summaryOutro,
    ];

    return lines.join('\n');
  });

  // Link para enviar o conteúdo completo ao WhatsApp (258859388333)
  readonly whatsappResultUrl = computed(() => {
    const summary = this.assessmentSummaryText();
    if (!summary) return `https://wa.me/${environment.whatsappNumber}`;
    return `https://wa.me/${environment.whatsappNumber}?text=${encodeURIComponent(summary)}`;
  });

  // Link para enviar o conteúdo completo por E-mail (contato@phandatechsolutions.com)
  readonly emailResultUrl = computed(() => {
    const data = this.formData();
    const result = this.aiResult();
    if (!result) return `mailto:${environment.contactEmail}`;

    const tr = this.t().result;
    const nivelLabel = tr.levels[result.classificacao].toUpperCase();
    const subject = tr.emailSubject
      .replace('{nome}', data.nomeCliente)
      .replace('{nivel}', nivelLabel);

    return `mailto:${environment.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(this.assessmentSummaryText())}`;
  });

  updateField(field: FieldName, value: string): void {
    this.formData.update((current) => ({ ...current, [field]: value }));
    this.touched.update((current) => ({ ...current, [field]: true }));
  }

  markTouched(field: FieldName): void {
    this.touched.update((current) => ({ ...current, [field]: true }));
  }

  showError(field: FieldName): string | null {
    return this.touched()[field] ? (this.errors()[field] ?? null) : null;
  }

  toggleMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  getRiskBadgeClasses(level: RiskLevel): string {
    switch (level) {
      case 'alto':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'médio':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    this.touched.set({
      nomeCliente: true,
      telefoneWhatsapp: true,
      email: true,
      tipoNegocio: true,
      localizacao: true,
      ativo: true,
      perdaPotencial: true,
      historicoPerdas: true,
      disposicaoPagamento: true,
    });

    if (!this.isFormValid() || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);
    this.hasSubmitError.set(false);

    const payload: RiskAssessmentRequest = {
      ...this.formData(),
      idioma: this.i18n.lang(),
    };

    this.assessmentService.submitAssessment(payload).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        this.submitSuccess.set(true);
        this.aiResult.set(res);

        setTimeout(() => {
          document.getElementById('resultado-ia')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 100);
      },
      error: () => {
        this.isSubmitting.set(false);
        this.hasSubmitError.set(true);
      },
    });
  }
}
