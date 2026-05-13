// ─────────────────────────────────────────────────────────────
//  pix-status.js  –  Vercel Serverless Function
//  Consulta o status de uma transação PIX na Paradise Pags
//  Chamado por: recompensas/pagamento.html → polling a cada 5s
// ─────────────────────────────────────────────────────────────

module.exports = async function handler(req, res) {
  // Apenas GET é aceito
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Chave da API — configurada como variável de ambiente no painel da Vercel
  const PARADISE_API_KEY = process.env.PARADISE_API_KEY;
  if (!PARADISE_API_KEY) {
    return res.status(500).json({ error: 'Chave de API não configurada no servidor.' });
  }

  const { transactionId } = req.query;
  if (!transactionId) {
    return res.status(400).json({ error: 'transactionId é obrigatório.' });
  }

  try {
    const response = await fetch(
      `https://multi.paradisepags.com/api/v1/query.php?action=get_transaction&id=${encodeURIComponent(transactionId)}`,
      {
        method:  'GET',
        headers: { 'X-API-Key': PARADISE_API_KEY },
        signal:  AbortSignal.timeout(10000)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.message || 'Erro ao consultar transação.' });
    }

    // ─────────────────────────────────────────────────────────
    //  Mapeamento de status:
    //  Paradise Pags pode retornar em inglês ou português.
    //  O pagamento.html espera 'COMPLETED' para confirmar.
    // ─────────────────────────────────────────────────────────
    const paradiseStatus = (data.status || '').toLowerCase().trim();
    const statusAprovado = ['approved', 'aprovado', 'completed', 'paid', 'pago'].includes(paradiseStatus);
    const mappedStatus   = statusAprovado ? 'COMPLETED' : paradiseStatus.toUpperCase();

    return res.status(200).json({
      status:        mappedStatus,        // 'COMPLETED' se pago, senão 'PENDING' etc.
      amount:        data.amount,
      amount_reais:  data.amount_in_reais,
      external_id:   data.external_id,
      raw_status:    data.status          // status original da Paradise Pags (debug)
    });

  } catch (err) {
    return res.status(502).json({ error: 'Erro ao conectar com a gateway.' });
  }
};