/**
 * Backend serverless do Phanda Risco via Google Apps Script + DeepSeek API.
 * Recebe POST do Angular, consulta o DeepSeek e grava os dados no Google Sheets.
 *
 * Colunas da aba "Avaliacoes" (A até L):
 * timestamp | nome_cliente | telefone_whatsapp | email | tipo_negocio |
 * localizacao | ativo | perda_potencial | historico_perdas |
 * disposicao_pagamento | classificacao_ia | recomendacao_ia
 */

const SHEET_NAME = 'Avaliacoes';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

/**
 * Endpoint GET opcional para testar no navegador se a implantação pública está ativa.
 */
function doGet() {
  return jsonResponse({ status: 'ok', service: 'Phanda Risco API' });
}

/**
 * Recebe o envio do formulário Angular, chama a DeepSeek e grava na planilha.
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

    // 3. Retorna o resultado para o frontend Angular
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
          'Você é um assistente de avaliação de risco para pequenos negócios em Moçambique. Seja direto, prático e responda em português em no máximo 3 frases.',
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
