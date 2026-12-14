export const WHATSAPP = '5562982616305';

/** Link do WhatsApp com a mensagem já preenchida. */
export const linkWhatsApp = (mensagem) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

export const MSG_ORCAMENTO = 'Olá, vim pelo site da Portus Tech e quero pedir um orçamento.';
