"use client";

import { useActionState, useId, useState } from "react";
import { joinWaitlist, type WaitlistField, type WaitlistState } from "@/app/actions/waitlist";
import { Stamp } from "@/components/ui/stamp";

const initialState: WaitlistState = { status: "idle" };

type Tone = "light" | "dark";

function Field({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  state,
  tone,
  required = false,
}: {
  name: WaitlistField;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  state: WaitlistState;
  tone: Tone;
  required?: boolean;
}) {
  const id = useId();
  const error = state.fieldErrors?.[name];
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label
        htmlFor={id}
        className={`text-[13px] font-semibold ${tone === "dark" ? "text-white" : "text-ink"}`}
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={state.values?.[name]}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-erro` : undefined}
        className={`h-12 w-full rounded-md border bg-white px-4 text-[15px] text-ink transition-colors outline-none placeholder:text-gray-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-50 focus-visible:outline-none ${error ? "border-error-500" : "border-gray-200"}`}
      />
      {error && (
        <p id={`${id}-erro`} className={`text-[13px] font-medium ${tone === "dark" ? "text-[#ff9b9e]" : "text-error-700"}`}>
          {error}
        </p>
      )}
    </div>
  );
}

function Confirmation({ state, tone }: { state: WaitlistState; tone: Tone }) {
  const [copied, setCopied] = useState(false);
  const dark = tone === "dark";
  const where =
    state.contactKind === "whatsapp" ? "no seu WhatsApp" : state.contactKind === "email" ? "no seu e-mail" : "";

  async function share() {
    const url = window.location.origin;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Fideon", text: "Cartão fidelidade digital para o seu negócio. Entre na lista de lançamento:", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Compartilhamento cancelado pela pessoa: nada a fazer.
    }
  }

  return (
    <div role="status" className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" aria-hidden="true">
        <Stamp state="filled" className="size-8" animate delay={150} />
        {Array.from({ length: 8 }, (_, i) => (
          <Stamp key={i} state="empty" surface={dark ? "brand" : "light"} className="size-8" />
        ))}
        <Stamp state="reward" className="size-8" />
      </div>
      <div>
        <p className={`font-display text-2xl font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>
          {state.firstName ? `Pronto, ${state.firstName}. Você entrou na lista.` : "Pronto. Você entrou na lista."}
        </p>
        <p className={`mt-1.5 text-[15px] leading-relaxed ${dark ? "text-gray-200" : "text-gray-600"}`}>
          Primeiro selo garantido. Vamos avisar {where} quando a Fideon abrir.
        </p>
      </div>
      <button
        type="button"
        onClick={share}
        className={`h-12 self-start rounded-lg px-5 text-[15px] font-bold transition-colors ${dark ? "bg-white/10 text-white hover:bg-white/15" : "bg-brand-50 text-brand-800 hover:bg-brand-100"}`}
      >
        {copied ? "Link copiado" : "Indicar para outro negócio"}
      </button>
    </div>
  );
}

export function WaitlistForm({
  variant = "full",
  tone = "light",
}: {
  variant?: "full" | "compact";
  tone?: Tone;
}) {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);

  if (state.status === "success") return <Confirmation state={state} tone={tone} />;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <input type="hidden" name="variant" value={variant} />
      {/* Armadilha para robôs: invisível e fora da ordem de tabulação */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Site
          <input type="text" name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {variant === "full" ? (
        <>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-3">
            <Field name="nome" label="Seu nome" placeholder="Ex.: Ana Paula" autoComplete="given-name" state={state} tone={tone} required />
            <Field name="contato" label="E-mail ou WhatsApp" placeholder="voce@email.com" autoComplete="email" state={state} tone={tone} required />
          </div>
          <Field name="negocio" label="Qual é o seu negócio?" placeholder="Ex.: cafeteria, barbearia, salão" state={state} tone={tone} />
        </>
      ) : null}

      <div className={variant === "compact" ? "flex flex-col gap-3 sm:flex-row sm:items-start" : "contents"}>
        {variant === "compact" && (
          <Field name="contato" label="E-mail ou WhatsApp" placeholder="voce@email.com" autoComplete="email" state={state} tone={tone} required />
        )}
        <button
          type="submit"
          disabled={pending}
          className={`h-[52px] shrink-0 rounded-lg bg-brand-400 px-7 text-base font-bold text-white transition-colors hover:bg-brand-600 disabled:cursor-wait disabled:bg-brand-200 ${variant === "compact" ? "w-full sm:mt-[26px] sm:h-12 sm:w-auto" : "w-full"}`}
        >
          {pending ? "Entrando na lista…" : "Entrar na lista"}
        </button>
      </div>

      <p aria-live="polite" className={`text-[13px] ${state.message ? (tone === "dark" ? "font-medium text-[#ff9b9e]" : "font-medium text-error-700") : tone === "dark" ? "text-gray-400" : "text-gray-600"}`}>
        {state.message ?? "Avisamos só quando abrir. Nada de spam."}
      </p>
    </form>
  );
}
