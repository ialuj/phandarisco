export type SupportedLang = 'pt' | 'en';

export interface SelectOption {
  value: string;
  label: string;
}

export const TRANSLATIONS = {
  pt: {
    metaTitle: 'Phanda Risco — Avaliação de Risco para Negócios em Moçambique',
    nav: {
      howItWorks: 'Como funciona',
      assessment: 'Pré-avaliação',
      assessmentMobile: 'Fazer pré-avaliação',
      partners: 'Para Seguradoras',
      contact: 'Contato',
      contactMobile: 'Contato e WhatsApp',
      cta: 'Avaliar risco',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu',
    },
    hero: {
      badge: 'Avaliação de risco para negócios em Moçambique',
      title: 'Antes de comprar seguro, descubra quanto risco o seu negócio corre.',
      subtitle:
        'Ajudamos comerciantes, restaurantes, agricultores, oficinas e empresas de todo o país a identificar os riscos que enfrentam e escolher o seguro adequado.',
      cta: 'Começar pré-avaliação',
      trust1: '✓ Diagnóstico inicial rápido',
      trust2: '✓ Leva menos de 2 minutos',
      trust3: '✓ Apoio direto no WhatsApp',
    },
    steps: {
      s1Title: 'Preencha os dados',
      s1Desc: 'Simples, direto no celular.',
      s2Title: 'Veja o seu nível de risco',
      s2Desc: 'Análise imediata com IA.',
      s3Title: 'Receba orientação',
      s3Desc: 'Fale conosco pelo WhatsApp.',
    },
    form: {
      title: 'Pré-avaliação de Risco',
      requiredNotePrefix: 'Campos marcados com',
      requiredNoteSuffix: 'são obrigatórios',
      contactHeading: 'Seus dados de contato',
      businessHeading: 'Sobre o seu negócio',
      optionalTag: 'Opcional',
      selectPlaceholder: 'Selecione uma opção...',
      selectValuePlaceholder: 'Selecione o valor estimado...',
      selectAnnualPlaceholder: 'Selecione uma faixa anual...',
      fields: {
        nomeCliente: { label: 'Nome completo', placeholder: 'Ex: Maria Cossa' },
        telefoneWhatsapp: { label: 'Telefone / WhatsApp', placeholder: 'Ex: 84 123 4567' },
        email: { label: 'E-mail', placeholder: 'Ex: nome@email.com' },
        tipoNegocio: { label: '1. Tipo de negócio' },
        localizacao: {
          label: '2. Localização',
          placeholder: 'Ex: Maputo, Matola, Beira, Nampula...',
        },
        ativo: {
          label: '3. Ativo mais valioso',
          placeholder: 'Ex: Mercadorias, geleiras, máquinas, colheita...',
        },
        perdaPotencial: { label: '4. Perda potencial (inundação, incêndio ou roubo)' },
        historicoPerdas: {
          label: '5. Perdas nos últimos 2 anos',
          placeholder: 'Ex: Nenhuma, chuva estragou stock, assalto...',
        },
        disposicaoPagamento: { label: '6. Disposição de pagamento anual' },
      },
      options: {
        tiposNegocio: [
          { value: 'Agricultura', label: 'Agricultura' },
          { value: 'Loja', label: 'Loja / Comércio' },
          { value: 'Restaurante', label: 'Restaurante' },
          { value: 'Oficina', label: 'Oficina' },
          { value: 'Outro', label: 'Outro' },
        ] as SelectOption[],
        faixasPerda: [
          { value: 'Menos de 10 mil MZN', label: 'Menos de 10 mil MZN' },
          { value: '10-50 mil MZN', label: '10-50 mil MZN' },
          { value: '50-100 mil MZN', label: '50-100 mil MZN' },
          { value: 'Mais de 100 mil MZN', label: 'Mais de 100 mil MZN' },
        ] as SelectOption[],
        faixasPagamento: [
          { value: 'Menos de 500 MZN', label: 'Menos de 500 MZN' },
          { value: '500-1500 MZN', label: '500-1500 MZN' },
          { value: '1500-3000 MZN', label: '1500-3000 MZN' },
          { value: 'Mais de 3000 MZN', label: 'Mais de 3000 MZN' },
        ] as SelectOption[],
      },
      errors: {
        nomeRequired: 'Informe o seu nome.',
        nomeMin: 'Digite pelo menos 2 caracteres.',
        phoneRequired: 'Informe o seu número de telefone ou WhatsApp.',
        phoneInvalid: 'Digite um número válido (ex: 84 123 4567).',
        emailInvalid: 'Digite um e-mail válido ou deixe em branco.',
        tipoRequired: 'Selecione o tipo do seu negócio.',
        localRequired: 'Informe a cidade, bairro ou mercado onde atua.',
        localMin: 'Digite pelo menos 3 caracteres para a localização.',
        ativoRequired: 'Informe o bem mais valioso do negócio.',
        ativoMin: 'Descreva brevemente o ativo (mínimo 3 caracteres).',
        perdaRequired: 'Selecione o valor estimado da perda potencial.',
        historicoRequired: 'Informe se houve perdas nos últimos 2 anos (ex: "Nenhuma").',
        pagamentoRequired: 'Selecione quanto estaria disposto a pagar por ano.',
        networkError:
          'Não foi possível enviar agora. Verifique a sua ligação à internet e tente novamente.',
      },
      successMsg: 'Recebemos seus dados. Entraremos em contato pelo WhatsApp em até 24 horas.',
      submitIdle: 'Enviar pré-avaliação',
      submitLoading: 'A analisar os riscos do seu negócio...',
    },
    result: {
      title: 'Resultado da sua Pré-avaliação',
      riskPrefix: 'Risco',
      levels: {
        baixo: 'Baixo',
        médio: 'Médio',
        alto: 'Alto',
      },
      sendWhatsapp: 'Enviar pelo WhatsApp',
      sendEmail: 'Enviar por E-mail',
      summaryIntro: 'Olá Phanda Risco! Sou {nome} e fiz a pré-avaliação no site:',
      summaryOutro: 'Gostaria de saber mais sobre as opções de proteção e seguro adequadas.',
      emailSubject: 'Pré-avaliação Phanda Risco — {nome} (Risco {nivel})',
      notProvided: 'Não informado',
    },
    partners: {
      badge: 'Para Seguradoras e Corretoras',
      title: 'Receba clientes empresariais pré-qualificados e prontos para contratar seguro.',
      subtitle:
        'A Phanda Risco conecta a sua seguradora a comerciantes, restaurantes, oficinas, agricultores e empresas em todo Moçambique que já passaram por triagem de risco e têm orçamento definido.',
      p1Title: 'Leads com perfil completo',
      p1Desc:
        'Receba dados de setor, localização, ativo principal, histórico de sinistros e capacidade de pagamento anual.',
      p2Title: 'Destaque dos seus pacotes',
      p2Desc:
        'Integramos os seus produtos na nossa recomendação inteligente para sugerir o pacote certo a cada perfil de risco.',
      p3Title: 'Modelo por resultado',
      p3Desc:
        'Parceria transparente baseada num percentual acordado apenas sobre cada apólice efetivamente emitida.',
      ctaWhatsapp: 'Tornar-se seguradora parceira',
      ctaEmail: 'Solicitar proposta comercial',
      whatsappText:
        'Olá Phanda Risco! Represento uma seguradora/corretora e gostaria de saber como funciona a parceria para integração de pacotes e angariação de clientes.',
      emailSubject: 'Parceria Comercial — Phanda Risco',
      emailBody:
        'Olá equipa Phanda Tech Solutions,\n\nGostaria de receber a proposta comercial de parceria para integrar os nossos pacotes de seguros na plataforma Phanda Risco.\n\nEmpresa:\nNome:\nContacto:',
    },
    footer: {
      serviceBy: 'Phanda Risco é um serviço da',
      drawerFooter: 'Phanda Tech Solutions, SU, LDA — Moçambique',
    },
  },

  en: {
    metaTitle: 'Phanda Risco — Business Risk Assessment in Mozambique',
    nav: {
      howItWorks: 'How it works',
      assessment: 'Pre-assessment',
      assessmentMobile: 'Start pre-assessment',
      partners: 'For Insurers',
      contact: 'Contact',
      contactMobile: 'Contact & WhatsApp',
      cta: 'Assess risk',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close menu',
    },
    hero: {
      badge: 'Business risk assessment across Mozambique',
      title: 'Before buying insurance, discover how much risk your business faces.',
      subtitle:
        'We help retailers, restaurants, farmers, workshops, and companies across the country identify their risks and choose the right insurance coverage.',
      cta: 'Start pre-assessment',
      trust1: '✓ Fast initial diagnosis',
      trust2: '✓ Takes under 2 minutes',
      trust3: '✓ Direct WhatsApp support',
    },
    steps: {
      s1Title: 'Fill in your details',
      s1Desc: 'Simple, straight from your phone.',
      s2Title: 'See your risk level',
      s2Desc: 'Instant AI-powered analysis.',
      s3Title: 'Get guidance',
      s3Desc: 'Talk to us via WhatsApp.',
    },
    form: {
      title: 'Risk Pre-Assessment',
      requiredNotePrefix: 'Fields marked with',
      requiredNoteSuffix: 'are required',
      contactHeading: 'Your contact details',
      businessHeading: 'About your business',
      optionalTag: 'Optional',
      selectPlaceholder: 'Select an option...',
      selectValuePlaceholder: 'Select estimated value...',
      selectAnnualPlaceholder: 'Select an annual range...',
      fields: {
        nomeCliente: { label: 'Full name', placeholder: 'e.g., Maria Cossa' },
        telefoneWhatsapp: { label: 'Phone / WhatsApp', placeholder: 'e.g., 84 123 4567' },
        email: { label: 'Email', placeholder: 'e.g., name@email.com' },
        tipoNegocio: { label: '1. Business type' },
        localizacao: {
          label: '2. Location',
          placeholder: 'e.g., Maputo, Matola, Beira, Nampula...',
        },
        ativo: {
          label: '3. Most valuable asset',
          placeholder: 'e.g., Stock, freezers, machinery, harvest...',
        },
        perdaPotencial: { label: '4. Potential loss (flood, fire, or theft)' },
        historicoPerdas: {
          label: '5. Losses in the last 2 years',
          placeholder: 'e.g., None, rain damaged stock, burglary...',
        },
        disposicaoPagamento: { label: '6. Annual insurance budget' },
      },
      options: {
        tiposNegocio: [
          { value: 'Agricultura', label: 'Agriculture' },
          { value: 'Loja', label: 'Retail / Shop' },
          { value: 'Restaurante', label: 'Restaurant' },
          { value: 'Oficina', label: 'Workshop / Garage' },
          { value: 'Outro', label: 'Other' },
        ] as SelectOption[],
        faixasPerda: [
          { value: 'Menos de 10 mil MZN', label: 'Under 10,000 MZN' },
          { value: '10-50 mil MZN', label: '10,000 – 50,000 MZN' },
          { value: '50-100 mil MZN', label: '50,000 – 100,000 MZN' },
          { value: 'Mais de 100 mil MZN', label: 'Over 100,000 MZN' },
        ] as SelectOption[],
        faixasPagamento: [
          { value: 'Menos de 500 MZN', label: 'Under 500 MZN / year' },
          { value: '500-1500 MZN', label: '500 – 1,500 MZN / year' },
          { value: '1500-3000 MZN', label: '1,500 – 3,000 MZN / year' },
          { value: 'Mais de 3000 MZN', label: 'Over 3,000 MZN / year' },
        ] as SelectOption[],
      },
      errors: {
        nomeRequired: 'Please enter your name.',
        nomeMin: 'Enter at least 2 characters.',
        phoneRequired: 'Please enter your phone or WhatsApp number.',
        phoneInvalid: 'Enter a valid number (e.g., 84 123 4567).',
        emailInvalid: 'Enter a valid email or leave it blank.',
        tipoRequired: 'Please select your business type.',
        localRequired: 'Enter the city, neighborhood, or market.',
        localMin: 'Enter at least 3 characters for the location.',
        ativoRequired: 'Describe your most valuable business asset.',
        ativoMin: 'Briefly describe the asset (at least 3 characters).',
        perdaRequired: 'Select the estimated potential loss.',
        historicoRequired: 'State any losses in the last 2 years (e.g., "None").',
        pagamentoRequired: 'Select your estimated annual budget.',
        networkError:
          'Unable to submit right now. Please check your internet connection and try again.',
      },
      successMsg: 'We received your details. Our team will reach out via WhatsApp within 24 hours.',
      submitIdle: 'Submit pre-assessment',
      submitLoading: 'Analyzing your business risks...',
    },
    result: {
      title: 'Your Pre-Assessment Result',
      riskPrefix: 'Risk:',
      levels: {
        baixo: 'Low',
        médio: 'Medium',
        alto: 'High',
      },
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      summaryIntro:
        'Hello Phanda Risco! I am {nome} and I completed the pre-assessment on the website:',
      summaryOutro: 'I would like to learn more about suitable protection and insurance options.',
      emailSubject: 'Phanda Risco Pre-Assessment — {nome} ({nivel} Risk)',
      notProvided: 'Not provided',
    },
    partners: {
      badge: 'For Insurers & Brokers',
      title: 'Receive pre-qualified business leads ready to purchase insurance.',
      subtitle:
        'Phanda Risco connects your insurance company with retailers, restaurants, workshops, farmers, and businesses across Mozambique that have already completed risk screening and defined their budget.',
      p1Title: 'Complete lead profiles',
      p1Desc:
        'Get sector, location, core assets, claims history, and annual budget capacity upfront.',
      p2Title: 'Featured insurance packages',
      p2Desc:
        'We integrate your products into our smart recommendation engine to match the right package to each risk profile.',
      p3Title: 'Performance-based model',
      p3Desc:
        'Transparent partnership based on an agreed percentage only for each policy actually issued.',
      ctaWhatsapp: 'Become a partner insurer',
      ctaEmail: 'Request commercial proposal',
      whatsappText:
        'Hello Phanda Risco! I represent an insurer/broker and would like to learn how the partnership works for package integration and client acquisition.',
      emailSubject: 'Commercial Partnership — Phanda Risco',
      emailBody:
        'Hello Phanda Tech Solutions team,\n\nI would like to receive your commercial partnership proposal to integrate our insurance packages into the Phanda Risco platform.\n\nCompany:\nName:\nContact:',
    },
    footer: {
      serviceBy: 'Phanda Risco is a service by',
      drawerFooter: 'Phanda Tech Solutions, SU, LDA — Mozambique',
    },
  },
} as const;
