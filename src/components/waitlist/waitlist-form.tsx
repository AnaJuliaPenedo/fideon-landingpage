"use client";

import { useActionState, useId, useState } from "react";
import { joinWaitlist, type WaitlistField, type WaitlistState } from "@/app/actions/waitlist";
import { Stamp } from "@/components/ui/stamp";
import { businesses, useOptionalBusiness, type BusinessId } from "@/components/hero/business";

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
  hideLabel = false,
}: {
  name: WaitlistField;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  state: WaitlistState;
  tone: Tone;
  required?: boolean;
  hideLabel?: boolean;
}) {
  const id = useId();
  const error = state.fieldErrors?.[name];
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label
        htmlFor={id}
        className={`text-sm leading-6 font-semibold ${tone === "dark" ? "text-white" : "text-ink"} ${hideLabel ? "sr-only" : ""}`}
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
        className={`h-12 w-full rounded-md border bg-white px-4 text-base text-ink transition-colors outline-none placeholder:text-gray-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-50 focus-visible:outline-none ${error ? "border-error-500" : "border-gray-200"}`}
      />
      {error && (
        <p id={`${id}-erro`} className={`text-sm leading-6 font-medium ${tone === "dark" ? "text-[#ff9b9e]" : "text-error-700"}`}>
          {error}
        </p>
      )}
    </div>
  );
}

function Confirmation({ state, tone }: { state: WaitlistState; tone: Tone }) {
  const [copied, setCopied] = useState(false);
  const chosen = state.values?.negocio as BusinessId | undefined;
  const noun = chosen && chosen in businesses && chosen !== "outro" ? businesses[chosen].noun : "";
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
      <div className="flex flex-wrap gap-2" aria-hidden="true">
        <Stamp state="filled" className="size-8" animate delay={150} />
        {Array.from({ length: 8 }, (_, i) => (
          <Stamp key={i} state="empty" surface={dark ? "brand" : "light"} className="size-8" />
        ))}
        <Stamp state="reward" className="size-8" />
      </div>
      <div>
        <p className={`font-display text-2xl leading-8 font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>
          Pronto. Você entrou na lista.
        </p>
        <p className={`mt-2 text-base leading-6 ${dark ? "text-gray-200" : "text-gray-600"}`}>
          Primeiro selo {noun ? `da sua ${noun} ` : ""}garantido. Vamos avisar {where} quando a Fideon abrir.
        </p>
      </div>
      <button
        type="button"
        onClick={share}
        className={`h-12 self-start rounded-lg px-6 text-base font-bold transition-colors ${dark ? "bg-white/10 text-white hover:bg-white/15" : "bg-brand-50 text-brand-800 hover:bg-brand-100"}`}
      >
        {copied ? "Link copiado" : "Indicar para outro negócio"}
      </button>
    </div>
  );
}

/** Tipo de negócio em chips: no hero, a escolha também troca a prévia do app. */
function BusinessChips({ tone }: { tone: Tone }) {
  const ctx = useOptionalBusiness();
  const [local, setLocal] = useState<BusinessId>("cafeteria");
  const value = ctx?.id ?? local;
  const set = ctx?.setId ?? setLocal;
  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className={`mb-2 text-sm leading-6 font-semibold ${tone === "dark" ? "text-white" : "text-ink"}`}>
        Qual é o seu negócio?
      </legend>
      {/* No celular: uma linha que rola para o lado (economiza altura na primeira tela) */}
      <div className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {(Object.keys(businesses) as BusinessId[]).map((key) => {
          const b = businesses[key];
          return (
            <label
              key={key}
              className="shrink-0 cursor-pointer rounded-full border border-gray-200 bg-white px-4 py-2 text-sm leading-6 font-semibold text-ink transition-[background-color,border-color,color,scale] select-none hover:border-brand-200 active:scale-[0.96] has-checked:border-brand-500 has-checked:bg-brand-500 has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-400"
            >
              <input
                type="radio"
                name="negocio"
                value={key}
                checked={value === key}
                onChange={() => set(key)}
                className="sr-only"
              />
              <span aria-hidden="true">{b.emoji}</span> {b.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function WaitlistForm({
  variant = "hero",
  tone = "light",
}: {
  variant?: "hero" | "compact";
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

      {variant === "hero" && <BusinessChips tone={tone} />}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <Field
          name="contato"
          label="E-mail ou WhatsApp"
          placeholder="Seu e-mail ou WhatsApp"
          autoComplete="email"
          state={state}
          tone={tone}
          required
          hideLabel={variant === "hero"}
        />
        <button
          type="submit"
          disabled={pending}
          className={`h-12 w-full shrink-0 rounded-lg bg-brand-400 px-6 text-base font-bold text-white transition-[background-color,scale] hover:bg-brand-600 active:scale-[0.98] disabled:cursor-wait disabled:bg-brand-200 sm:w-auto ${variant === "compact" ? "sm:mt-8" : ""}`}
        >
          {pending ? "Entrando…" : "Entrar na lista"}
        </button>
      </div>

      <p aria-live="polite" className={`text-sm leading-6 ${state.message ? (tone === "dark" ? "font-medium text-[#ff9b9e]" : "font-medium text-error-700") : tone === "dark" ? "text-gray-400" : "text-gray-600"}`}>
        {state.message ?? "Avisamos só quando abrir. Nada de spam."}
      </p>
    </form>
  );
}
