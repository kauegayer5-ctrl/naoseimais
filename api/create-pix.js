// ─────────────────────────────────────────────────────────────
//  create-pix.js  –  Vercel Serverless Function
//  Cria uma transação PIX na Paradise Pags
//  Chamado por: recompensas/pagamento.html → fetch('/api/create-pix')
// ─────────────────────────────────────────────────────────────

module.exports = async function handler(req, res) {
  // Apenas POST é aceito
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Chave da API — configurada como variável de ambiente no painel da Vercel
  const PARADISE_API_KEY = process.env.PARADISE_API_KEY;
  if (!PARADISE_API_KEY) {
    return res.status(500).json({ error: 'Chave de API não configurada no servidor.' });
  }

  // Dados enviados pelo pagamento.html
  const { amount, customer, item, utm } = req.body || {};

  // Validação básica
  if (
    !amount ||
    !customer || !customer.name || !customer.document ||
    !customer.phone || !item || !item.title
  ) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes.' });
  }

  // Gera uma referência única para esta transação
  const reference = 'REF-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  // Monta o payload para a Paradise Pags
  const payload = {
    amount:      amount,                                          // já vem em centavos do front
    description: item.title,                                     // nome do produto
    reference:   reference,
    source:      'api_externa',                                  // ignora validação de productHash
    customer: {
      name:     customer.name.trim(),
      email:    customer.email || 'noreply@checkout.com',
      document: String(customer.document).replace(/\D/g, ''),   // só números
      phone:    String(customer.phone).replace(/\D/g, '')       // só números
    }
  };

  // Adiciona UTMs se existirem (integração Utmify)
  if (utm) {
    payload.tracking = {
      utm_source:   utm.utm_source   || '',
      utm_medium:   utm.utm_medium   || '',
      utm_campaign: utm.utm_campaign || '',
      utm_content:  utm.utm_content  || '',
      utm_term:     utm.utm_term     || '',
      src:          utm.src          || '',
      sck:          utm.sck          || ''
    };
  }

  // Tenta até 3 vezes (com espera progressiva) para tolerar instabilidades
  const delays = [1000, 2000, 4000];

  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) {
      await new Promise(r => setTimeout(r, delays[attempt - 1]));
    }

    try {
      const response = await fetch('https://multi.paradisepags.com/api/v1/transaction.php', {
        method:  'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key':    PARADISE_API_KEY
        },
        body:   JSON.stringify(payload),
        signal: AbortSignal.timeout(15000)
      });

      const data = await response.json();

      // Erro 5xx → tenta novamente
      if (response.status >= 500 && attempt < 2) continue;

      // Erro da Paradise Pags
      if (!response.ok) {
        return res.status(response.status).json({ error: data.message || 'Erro na gateway de pagamento.' });
      }

      // ✅ Sucesso — retorna o que o pagamento.html espera:
      //    transactionId → usado no polling de status
      //    pixCode       → código copia-e-cola exibido na tela
      return res.status(200).json({
        transactionId: String(data.transaction_id),
        pixCode:       data.qr_code
      });

    } catch (err) {
      if (attempt === 2) {
        return res.status(502).json({ error: 'Gateway de pagamento inacessível. Tente novamente.' });
      }
    }
  }
};
