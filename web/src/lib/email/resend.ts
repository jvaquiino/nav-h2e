import { Resend } from "resend";

// Criado sob demanda: `next build` importa as rotas para coletar dados das
// páginas, e `new Resend()` sem chave lança erro na importação, quebrando o build.
let client: Resend | undefined;

export function getResend() {
  if (!client) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY não configurada: o envio de e-mails está desativado.");
    }
    client = new Resend(apiKey);
  }
  return client;
}
