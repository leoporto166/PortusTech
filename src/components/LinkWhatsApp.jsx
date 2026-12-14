import { linkWhatsApp } from '../data/contato.js';

/** Todo link para o WhatsApp do site passa por aqui. */
export default function LinkWhatsApp({ mensagem, children, ...props }) {
  return (
    <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
