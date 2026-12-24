import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RiskAssessmentService } from './services/risk-assessment.service';
import {
  RiskAssessmentRequest,
  RiskAssessmentResponse,
  RiskLevel,
} from './models/risk-assessment.model';
import { environment } from '../environments/environment';

type FieldName = keyof RiskAssessmentRequest;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
})
export class AppComponent {
  private readonly assessmentService = inject(RiskAssessmentService);

  // Estado do menu hambúrguer mobile
  readonly mobileMenuOpen = signal(false);

  // Opções dos campos select
  readonly tiposNegocio = ['Agricultura', 'Loja', 'Restaurante', 'Oficina', 'Outro'];

  readonly faixasPerdaPotencial = [
    'Menos de 10 mil MZN',
    '10-50 mil MZN',
    '50-100 mil MZN',
    'Mais de 100 mil MZN',
  ];

  readonly faixasPagamentoAnual = [
    'Menos de 500 MZN',
    '500-1500 MZN',
    '1500-3000 MZN',
    'Mais de 3000 MZN',
  ];

  // Placeholders de prova social
  readonly depoimentos = [
    {
      negocio: 'Mercearia no Mercado do Xipamanine',
      nome: 'Em breve',
      texto: 'Em breve',
    },
    {
      negocio: 'Restaurante na Baixa de Maputo',
      nome: 'Em breve',
      texto: 'Em breve',
    },
    {
      negocio: 'Oficina Auto na Matola',
      nome: 'Em breve',
      texto: 'Em breve',
    },
  ];

  // Dados de contato vindos do environment
  readonly whatsappDisplay = environment.whatsappDisplay;
  readonly contactEmail = environment.contactEmail;

  // Estado do formulário via Signals
  readonly formData = signal<RiskAssessmentRequest>({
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

  // Controle de campos tocados para exibir erros em tempo real sem poluir o início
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
  readonly submitError = signal<string | null>(null);
  readonly aiResult = signal<RiskAssessmentResponse | null>(null);

  // Links de contacto comercial para seguradoras e corretoras
  readonly whatsappPartnerUrl =
    `https://wa.me/${environment.whatsappNumber}?text=` +
    encodeURIComponent(
      'Olá Phanda Risco! Represento uma seguradora/corretora e gostaria de saber como funciona a parceria para integração de pacotes e angariação de clientes.',
    );

  readonly emailPartnerUrl =
    `mailto:${environment.contactEmail}?subject=` +
    encodeURIComponent('Parceria Comercial — Phanda Risco') +
    '&body=' +
    encodeURIComponent(
      'Olá equipa Phanda Tech Solutions,\n\nGostaria de receber a proposta comercial de parceria para integrar os nossos pacotes de seguros na plataforma Phanda Risco.\n\nEmpresa:\nNome:\nContacto:',
    );

  // Validação em tempo real (computed signal)
  readonly errors = computed<Partial<Record<FieldName, string>>>(() => {
    const data = this.formData();
    const errs: Partial<Record<FieldName, string>> = {};

    if (!data.nomeCliente.trim()) {
      errs.nomeCliente = 'Informe o seu nome.';
    } else if (data.nomeCliente.trim().length < 2) {
      errs.nomeCliente = 'Digite pelo menos 2 caracteres.';
    }

    const digits = data.telefoneWhatsapp.replace(/\D/g, '');
    if (!data.telefoneWhatsapp.trim()) {
      errs.telefoneWhatsapp = 'Informe o seu número de telefone ou WhatsApp.';
    } else if (digits.length < 9) {
      errs.telefoneWhatsapp = 'Digite um número válido (ex: 84 123 4567).';
    }

    // E-mail é opcional: só valida o formato se o cliente preencher
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errs.email = 'Digite um e-mail válido ou deixe em branco.';
    }

    if (!data.tipoNegocio) {
      errs.tipoNegocio = 'Selecione o tipo do seu negócio.';
    }
    if (!data.localizacao.trim()) {
      errs.localizacao = 'Informe a cidade, bairro ou mercado onde atua.';
    } else if (data.localizacao.trim().length < 3) {
      errs.localizacao = 'Digite pelo menos 3 caracteres para a localização.';
    }
    if (!data.ativo.trim()) {
      errs.ativo = 'Informe o bem mais valioso do negócio.';
    } else if (data.ativo.trim().length < 3) {
      errs.ativo = 'Descreva brevemente o ativo (mínimo 3 caracteres).';
    }
    if (!data.perdaPotencial) {
      errs.perdaPotencial = 'Selecione o valor estimado da perda potencial.';
    }
    if (!data.historicoPerdas.trim()) {
      errs.historicoPerdas =
        'Informe se houve perdas nos últimos 2 anos (ex: "Nenhuma" ou "Roubo em 2025").';
    }
    if (!data.disposicaoPagamento) {
      errs.disposicaoPagamento = 'Selecione quanto estaria disposto a pagar por ano.';
    }

    return errs;
  });

  readonly isFormValid = computed(() => Object.keys(this.errors()).length === 0);

  // Conta quantos dos 8 campos obrigatórios já foram preenchidos corretamente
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

  // Percentual para a barra de progresso animada (0% a 100%)
  readonly progressPercent = computed(() => Math.round((this.completedFieldsCount() / 8) * 100));

  // Texto completo do formulário + resultado da IA (usado no WhatsApp e no E-mail)
  private readonly assessmentSummaryText = computed(() => {
    const data = this.formData();
    const result = this.aiResult();
    if (!result) return '';

    return [
      `Olá Phanda Risco! Sou ${data.nomeCliente} e fiz a pré-avaliação no site:`,
      '',
      `• Nome: ${data.nomeCliente}`,
      `• Telefone / WhatsApp: ${data.telefoneWhatsapp}`,
      `• E-mail: ${data.email.trim() || 'Não informado'}`,
      `• Tipo de negócio: ${data.tipoNegocio}`,
      `• Localização: ${data.localizacao}`,
      `• Ativo mais valioso: ${data.ativo}`,
      `• Perda potencial: ${data.perdaPotencial}`,
      `• Perdas nos últimos 2 anos: ${data.historicoPerdas}`,
      `• Disposição de pagamento anual: ${data.disposicaoPagamento}`,
      '',
      `• Classificação de risco: ${result.classificacao.toUpperCase()}`,
      `• Recomendação: ${result.recomendacao}`,
      '',
      'Gostaria de saber mais sobre as opções de proteção e seguro adequadas.',
    ].join('\n');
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

    const subject = `Pré-avaliação Phanda Risco — ${data.nomeCliente} (Risco ${result.classificacao.toUpperCase()})`;
    const body = this.assessmentSummaryText();
    return `mailto:${environment.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Atualiza um campo do formulário e marca como tocado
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

  // Controle do drawer mobile
  toggleMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  // Classes visuais do badge conforme nível de risco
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

  // Envio do formulário para o Google Apps Script
  onSubmit(event: Event): void {
    event.preventDefault();

    // Marca todos os campos como tocados para revelar eventuais pendências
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
    this.submitError.set(null);

    this.assessmentService.submitAssessment(this.formData()).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        this.submitSuccess.set(true);
        this.aiResult.set(res);

        // Rola suavemente até o card de resultado da IA
        setTimeout(() => {
          document.getElementById('resultado-ia')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 100);
      },
      error: () => {
        this.isSubmitting.set(false);
        this.submitError.set(
          'Não foi possível enviar agora. Verifique a sua ligação à internet e tente novamente.',
        );
      },
    });
  }
}
