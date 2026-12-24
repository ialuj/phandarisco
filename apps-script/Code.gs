/**
 * Backend serverless do Phanda Risco via Google Apps Script + DeepSeek API.
 * Recebe POST do Angular, consulta o DeepSeek, grava no Google Sheets (colunas A até L)
 * e envia notificação automática por e-mail para contato@phandatechsolutions.com.
 */

const SHEET_NAME = 'Avaliacoes';
const EMAIL_DESTINO = 'contato@phandatechsolutions.com';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

/**
 * Endpoint GET opcional para testar no navegador se a implantação pública está ativa.
 */
function doGet() {
  return jsonResponse({ status: 'ok', service: 'Phanda Risco API' });
}

/**
 * Recebe o envio do formulário Angular, chama a DeepSeek, grava na planilha e envia e-mail.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: 'error', message: 'Corpo da requisição vazio.' });
    }

    const data = JSON.parse(e.postData.contents);

    // 1. Consulta a DeepSeek API para classificar o risco e gerar recomendação
    const aiOutput = chamarDeepSeek(data);

    // 2. Grava na planilha do Google Sheets (colunas A até L)
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    sheet.appendRow([
      new Date().toISOString(),
      data.nomeCliente || '',
      data.telefoneWhatsapp || '',
      data.email || '',
      data.tipoNegocio || '',
      data.localizacao || '',
      data.ativo || '',
      data.perdaPotencial || '',
      data.historicoPerdas || '',
      data.disposicaoPagamento || '',
      aiOutput.classificacao,
      aiOutput.recomendacao,
    ]);

    // 3. Envia e-mail automático para contato@phandatechsolutions.com
    enviarEmailNotificacao(data, aiOutput);

    // 4. Retorna o resultado para o frontend Angular
    return jsonResponse({
      status: 'success',
      classificacao: aiOutput.classificacao,
      recomendacao: aiOutput.recomendacao,
    });
  } catch (err) {
    return jsonResponse({
      status: 'error',
      classificacao: 'médio',
      recomendacao:
        'Recebemos sua avaliação. Nossa equipe analisará seu perfil e responderá pelo WhatsApp.',
      message: err.toString(),
    });
  }
}

/**
 * Envia o resumo completo da avaliação para o e-mail da Phanda Tech Solutions.
 */
function enviarEmailNotificacao(data, aiOutput) {
  try {
    const telefoneLimpo = (data.telefoneWhatsapp || '').replace(/\D/g, '');
    const linkWhatsappCliente = telefoneLimpo
      ? `https://wa.me/${telefoneLimpo.startsWith('258') ? telefoneLimpo : '258' + telefoneLimpo}`
      : 'Não informado';

    const assunto = `[Phanda Risco] Nova pré-avaliação — ${data.nomeCliente || 'Cliente'} (Risco ${aiOutput.classificacao.toUpperCase()})`;

    const corpo = [
      'Nova pré-avaliação recebida no site Phanda Risco:',
      '',
      '=== DADOS DE CONTATO ===',
      `Nome: ${data.nomeCliente || '-'}`,
      `Telefone / WhatsApp: ${data.telefoneWhatsapp || '-'}`,
      `Responder no WhatsApp: ${linkWhatsappCliente}`,
      `E-mail: ${data.email || 'Não informado'}`,
      '',
      '=== DADOS DO NEGÓCIO ===',
      `Tipo de negócio: ${data.tipoNegocio || '-'}`,
      `Localização: ${data.localizacao || '-'}`,
      `Ativo mais valioso: ${data.ativo || '-'}`,
      `Perda potencial: ${data.perdaPotencial || '-'}`,
      `Perdas nos últimos 2 anos: ${data.historicoPerdas || '-'}`,
      `Disposição de pagamento anual: ${data.disposicaoPagamento || '-'}`,
      '',
      '=== ANÁLISE DA IA ===',
      `Classificação de risco: ${aiOutput.classificacao.toUpperCase()}`,
      `Recomendação: ${aiOutput.recomendacao}`,
    ].join('\n');

    const opcoesEmail = {
      to: EMAIL_DESTINO,
      subject: assunto,
      body: corpo,
      name: 'Phanda Risco',
    };

    if (data.email && data.email.trim()) {
      opcoesEmail.replyTo = data.email.trim();
    }

    MailApp.sendEmail(opcoesEmail);
  } catch (mailErr) {
    Logger.log('Erro ao enviar e-mail: ' + mailErr.toString());
  }
}

/**
 * Chama a DeepSeek API (formato compatível com OpenAI Chat Completions).
 */
function chamarDeepSeek(data) {
  const apiKey = PropertiesService.getScriptProperties().getProperty('DEEPSEEK_API_KEY');
  if (!apiKey) {
    throw new Error('DEEPSEEK_API_KEY não configurada nas Propriedades do Script.');
  }

  const promptUsuario =
    `Com base nos dados: tipo de negócio=${data.tipoNegocio}, ` +
    `localização=${data.localizacao}, ` +
    `ativo mais valioso=${data.ativo}, ` +
    `perda potencial=${data.perdaPotencial}, ` +
    `histórico de perdas=${data.historicoPerdas}, ` +
    `disposição de pagamento=${data.disposicaoPagamento}. ` +
    'Classifique o risco em baixo/médio/alto e recomende um tipo de seguro adequado. ' +
    'Responda em português, máximo 3 frases.';

  const payload = {
    model: DEEPSEEK_MODEL,
    messages: [
      {
        role: 'system',
        content:
          'Você é um assistente de avaliação de risco para negócios e empresas em Moçambique. Seja direto, prático e responda em português em no máximo 3 frases.',
      },
      {
        role: 'user',
        content: promptUsuario,
      },
    ],
    temperature: 0.4,
    max_tokens: 220,
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      Authorization: 'Bearer ' + apiKey,
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  };

  const response = UrlFetchApp.fetch(DEEPSEEK_API_URL, options);
  const statusCode = response.getResponseCode();
  const body = JSON.parse(response.getContentText());

  if (statusCode !== 200 || !body.choices || !body.choices.length) {
    throw new Error('Erro na resposta da DeepSeek API: ' + response.getContentText());
  }

  const textoGerado = body.choices[0].message.content.trim();
  const classificacao = extrairNivelRisco(textoGerado);

  return {
    classificacao: classificacao,
    recomendacao: textoGerado,
  };
}

/**
 * Extrai a classificação (baixo, médio ou alto) do texto retornado pela IA.
 */
function extrairNivelRisco(texto) {
  const normalizado = texto.toLowerCase();
  if (normalizado.includes('alto')) return 'alto';
  if (normalizado.includes('baixo')) return 'baixo';
  return 'médio';
}

/**
 * Retorna resposta JSON padronizada.
 */
function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
