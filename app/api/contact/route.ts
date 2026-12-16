import { Resend } from "resend";

import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

const CONTACT_EMAIL = "augusto.souza8330@gmail.com";
const MAX_BODY_SIZE = 10 * 1024;
const IDEMPOTENCY_KEY_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");

  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return Response.json(
          { message: "Origem da solicitação inválida." },
          { status: 403 },
        );
      }
    } catch {
      return Response.json(
        { message: "Origem da solicitação inválida." },
        { status: 403 },
      );
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);

  if (contentLength > MAX_BODY_SIZE) {
    return Response.json(
      { message: "O conteúdo enviado excede o limite permitido." },
      { status: 413 },
    );
  }

  let rawBody = "";

  if (request.body) {
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let totalBytes = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        totalBytes += value.byteLength;

        if (totalBytes > MAX_BODY_SIZE) {
          await reader.cancel();

          return Response.json(
            { message: "O conteúdo enviado excede o limite permitido." },
            { status: 413 },
          );
        }

        rawBody += decoder.decode(value, { stream: true });
      }

      rawBody += decoder.decode();
    } catch {
      return Response.json(
        { message: "Não foi possível ler os dados enviados." },
        { status: 400 },
      );
    }
  }

  let body: unknown;

  try {
    body = JSON.parse(rawBody);
  } catch {
    return Response.json(
      { message: "Não foi possível interpretar os dados enviados." },
      { status: 400 },
    );
  }

  const validation = contactSchema.safeParse(body);

  if (!validation.success) {
    return Response.json(
      { message: "Verifique os campos e tente novamente." },
      { status: 400 },
    );
  }

  const { name, email, phone, message, website } = validation.data;

  // Honeypot: responde como sucesso sem enviar e-mail para bots.
  if (website?.trim()) {
    return Response.json({ message: "Mensagem enviada com sucesso." });
  }

  const requestId = request.headers.get("idempotency-key");

  if (!requestId || !IDEMPOTENCY_KEY_PATTERN.test(requestId)) {
    return Response.json(
      { message: "Identificador de envio inválido. Atualize a página e tente novamente." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Resend não configurado: verifique as variáveis de ambiente.");
    return Response.json(
      { message: "O formulário está temporariamente indisponível." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send(
      {
        from,
        to: [CONTACT_EMAIL],
        replyTo: email,
        subject: "Nova mensagem recebida pelo portfólio",
        text: [
          "Nova mensagem recebida pelo formulário do portfólio.",
          "",
          `Nome: ${name}`,
          `E-mail: ${email}`,
          `Telefone: ${phone}`,
          "",
          "Mensagem:",
          message,
        ].join("\n"),
      },
      {
        idempotencyKey: `contact/${requestId}`,
      },
    );

    if (error) {
      console.error("Erro ao enviar mensagem pelo Resend:", error);
      return Response.json(
        { message: "Não foi possível enviar sua mensagem. Tente novamente." },
        { status: 502 },
      );
    }

    return Response.json({
      message: "Mensagem enviada com sucesso.",
      id: data?.id,
    });
  } catch (error) {
    // Trata apenas falhas inesperadas de rede/execução.
    console.error("Falha inesperada ao enviar mensagem:", error);
    return Response.json(
      { message: "Ocorreu um erro ao enviar sua mensagem. Tente novamente." },
      { status: 500 },
    );
  }
}
