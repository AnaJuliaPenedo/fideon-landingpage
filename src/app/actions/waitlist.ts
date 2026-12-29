"use server";

/**
 * Inscrição na lista de lançamento.
 *
 * Para onde vão os contatos: defina WAITLIST_WEBHOOK_URL (veja .env.example).
 * A action envia um POST com JSON para essa URL — funciona com Google Apps
 * Script (planilha), Make, Zapier, n8n, Formspree ou um endpoint próprio.
 * Sem a variável, em desenvolvimento a inscrição só aparece no terminal; em
 * produção a action recusa, para nenhum contato se perder em silêncio.
 */

export type WaitlistField = "nome" | "contato" | "negocio";

export type WaitlistState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<WaitlistField, string>>;
  values?: Partial<Record<WaitlistField, string>>;
  firstName?: string;
  contactKind?: "email" | "whatsapp";
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function classifyContact(raw: string): "email" | "whatsapp" | null {
  if (EMAIL.test(raw)) return "email";
  const digits = raw.replace(/\D/g, "");
  if (digits.length >= 10 && digits.length <= 13) return "whatsapp";
  return null;
}

const text = (fd: FormData, key: string, max = 120) =>
  String(fd.get(key) ?? "").trim().slice(0, max);

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const variant = text(formData, "variant") === "compact" ? "compact" : "full";
  const values = {
    nome: text(formData, "nome", 80),
    contato: text(formData, "contato"),
    negocio: text(formData, "negocio"),
  };

  // Campo invisível: pessoas não preenchem, robôs sim.
  if (text(formData, "site")) {
    return { status: "success", firstName: values.nome.split(" ")[0] };
  }

  const fieldErrors: WaitlistState["fieldErrors"] = {};
  if (variant === "full" && values.nome.length < 2) {
    fieldErrors.nome = "Digite seu nome.";
  }
  const contactKind = classifyContact(values.contato);
  if (!values.contato) {
    fieldErrors.contato = "Digite seu e-mail ou WhatsApp.";
  } else if (!contactKind) {
    fieldErrors.contato = "Confira o contato. Use um e-mail ou um WhatsApp com DDD.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  const entry = {
    ...values,
    tipoContato: contactKind,
    origem: variant === "full" ? "hero" : "cta-final",
    criadoEm: new Date().toISOString(),
  };

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (!res.ok) throw new Error(`Webhook respondeu ${res.status}`);
    } else if (process.env.NODE_ENV === "production") {
      throw new Error("WAITLIST_WEBHOOK_URL não configurada");
    } else {
      console.info("[lista de lançamento]", entry);
    }
  } catch (error) {
    console.error("[lista de lançamento] falha ao salvar", error);
    return {
      status: "error",
      message: "Não conseguimos salvar sua inscrição agora. Tente de novo em instantes.",
      values,
    };
  }

  return {
    status: "success",
    firstName: values.nome.split(" ")[0] || undefined,
    contactKind: contactKind ?? undefined,
  };
}
