import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { transactionId, status, amount, client } = req.body;

    console.log(`[WEBHOOK] Transaction ${transactionId}: ${status}`);

    if (status === 'OK') {
      console.log(`[EMAIL] Pagamento confirmado para ${client?.email}. Enviar números da sorte...`);

      // TODO: Enviar e-mail com os números da sorte
      // Exemplo com Resend (recomendado para Vercel):
      //
      // const resend = new Resend(process.env.RESEND_API_KEY);
      // await resend.emails.send({
      //   from: 'rifa@seudominio.com',
      //   to: client.email,
      //   subject: '🎉 Seus números da sorte chegaram!',
      //   html: `<p>Olá ${client.name}! Seu pagamento de R$ ${amount} foi confirmado.</p>`,
      // });
    }

    return res.status(200).send('OK');
  } catch (error: any) {
    console.error('[WEBHOOK ERROR]:', error.message);
    return res.status(500).send('Internal Server Error');
  }
}
