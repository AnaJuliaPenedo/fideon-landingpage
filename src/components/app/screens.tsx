/**
 * Telas do app Fideon recriadas em HTML a partir do Figma (página "Telas").
 * São ilustrações: todo o conteúdo fica oculto para leitores de tela pelo
 * <Phone role="img" aria-label>, que descreve a tela inteira.
 */
import { FideonSymbol } from "@/components/brand/logo";
import { Icon, type IconName } from "@/components/ui/icon";
import { Stamp } from "@/components/ui/stamp";

const avatarColors = {
  green: "bg-brand-500",
  amber: "bg-reward-400",
  blue: "bg-support-blue",
  purple: "bg-support-purple",
} as const;

function Avatar({
  initials,
  color = "green",
  className = "size-7 text-[9px]",
}: {
  initials: string;
  color?: keyof typeof avatarColors;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white ${avatarColors[color]} ${className}`}
    >
      {initials}
    </span>
  );
}

function TopBar({ title, dark = false }: { title: string; dark?: boolean }) {
  const btn = dark ? "bg-white/10 text-white" : "bg-white/20 text-white";
  return (
    <div className="flex items-center justify-between px-4 pt-9">
      <span className={`flex size-7 items-center justify-center rounded-full ${btn}`}>
        <Icon name="chevronLeft" className="size-3.5" />
      </span>
      <span className="text-[11px] font-bold text-white">{title}</span>
      <span className={`flex size-7 items-center justify-center rounded-full ${btn}`}>
        <Icon name="more" className="size-3.5" />
      </span>
    </div>
  );
}

function BottomNav({ active }: { active: "inicio" | "clientes" }) {
  const items: { id: string; label: string; icon: IconName }[] = [
    { id: "inicio", label: "Início", icon: "home" },
    { id: "clientes", label: "Clientes", icon: "users" },
    { id: "scan", label: "", icon: "scan" },
    { id: "cartao", label: "Cartão", icon: "card" },
    { id: "conta", label: "Conta", icon: "user" },
  ];
  return (
    <div className="mt-auto flex items-end justify-around border-t border-gray-100 bg-white px-2 pt-2 pb-4">
      {items.map((it) =>
        it.id === "scan" ? (
          <span
            key={it.id}
            className="-mt-4 flex size-9 items-center justify-center rounded-full bg-brand-400 text-white shadow-elevation-brand"
          >
            <Icon name="scan" className="size-4" />
          </span>
        ) : (
          <span
            key={it.id}
            className={`flex flex-col items-center gap-0.5 text-[8px] font-semibold ${it.id === active ? "text-brand-400" : "text-gray-600"}`}
          >
            <Icon name={it.icon} className="size-3.5" />
            {it.label}
          </span>
        ),
      )}
    </div>
  );
}

/* ---------- Perfil do cliente (hero) ---------- */
export function ProfileScreen() {
  const history = [
    ["Visita registrada", "Hoje, 14h32"],
    ["Visita registrada", "Ontem, 9h10"],
    ["Recompensa resgatada", "03/04, 13h10"],
    ["Visita registrada", "28/03, 8h45"],
  ];
  return (
    <>
      <div className="bg-brand-500 pb-5">
        <TopBar title="Perfil" />
        <div className="mt-3 flex flex-col items-center gap-1 text-white">
          <Avatar initials="AP" className="size-11 text-[13px] ring-2 ring-white/40" />
          <span className="mt-1 text-[13px] font-bold">Ana Paula Silva</span>
          <span className="text-[9px] text-white/75">Cliente desde mar 2025</span>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-4 pt-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-gray-600">Progresso</p>
            <p className="font-display text-[15px] font-bold">
              9<span className="text-[10px] text-gray-600"> /10</span>
            </p>
          </div>
          <span className="rounded-full bg-reward-50 px-2 py-0.5 text-[8px] font-bold text-reward-800">
            Falta 1!
          </span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <Stamp key={i} state={i < 9 ? "filled" : "empty"} className="size-[18px]" />
          ))}
        </div>
        <p className="text-center text-[9px] text-gray-600">🎁 Café grátis ao completar</p>
        <div className="grid grid-cols-2 gap-2 text-[9px] font-bold">
          <span className="rounded-md bg-brand-400 py-2 text-center text-white">Registrar visita</span>
          <span className="py-2 text-center">Ver QR Code</span>
        </div>
        <p className="mt-1 text-[9px] font-bold tracking-[0.08em] text-gray-600 uppercase">Histórico</p>
        <ul className="flex flex-col gap-2">
          {history.map(([t, d], i) => (
            <li key={i} className="flex items-center gap-2">
              <span
                className={`flex size-6 items-center justify-center rounded-md text-[10px] ${t.startsWith("Recompensa") ? "bg-reward-50" : "bg-brand-50 text-brand-500"}`}
              >
                {t.startsWith("Recompensa") ? "🏆" : <Icon name="check" className="size-3" />}
              </span>
              <span className="flex flex-col">
                <span className="text-[10px] font-medium">{t}</span>
                <span className="text-[8px] text-gray-600">{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <BottomNav active="clientes" />
    </>
  );
}

/* ---------- Personalizar cartão (etapa 1) ---------- */
export function CustomizeScreen() {
  const colors = ["bg-brand-500", "bg-ink", "bg-support-blue", "bg-support-purple", "bg-[#ec4899]", "bg-reward-400", "bg-error-500", "bg-[#136352]", "bg-reward-700", "bg-[#0f172a]"];
  return (
    <div className="flex flex-col gap-3 px-4 pt-9">
      <div className="flex justify-center gap-1">
        <span className="h-1 w-3 rounded-full bg-gray-200" />
        <span className="h-1 w-3 rounded-full bg-gray-200" />
        <span className="h-1 w-3 rounded-full bg-gray-200" />
        <span className="h-1 w-5 rounded-full bg-brand-400" />
      </div>
      <div>
        <p className="text-[13px] font-bold">Personalize seu cartão</p>
        <p className="text-[9px] text-gray-600">Escolha a cor e o ícone dos selos</p>
      </div>
      <div className="rounded-xl bg-brand-500 p-3 text-white">
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-white/20 px-1 text-[7px] font-bold">Logo</span>
          <span className="text-[10px] font-bold">Café Central</span>
        </div>
        <div className="mt-2 flex gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <Stamp key={i} surface="brand" state={i < 3 ? "filled" : i === 9 ? "reward" : "empty"} className="size-3.5" />
          ))}
        </div>
      </div>
      <p className="text-[8px] font-bold tracking-[0.08em] text-gray-600 uppercase">Cor do cartão</p>
      <div className="grid grid-cols-5 gap-2">
        {colors.map((c, i) => (
          <span key={c} className={`size-6 rounded-full ${c} ${i === 0 ? "ring-2 ring-brand-200 ring-offset-2" : ""}`} />
        ))}
      </div>
      <p className="text-[8px] font-bold tracking-[0.08em] text-gray-600 uppercase">Ícone dos selos</p>
      <div className="grid grid-cols-5 gap-1.5 text-[12px]">
        {["☕", "⭐", "❤️", "✂️", "🍕", "💈", "🧁", "🐾", "🍦", "💅"].map((e, i) => (
          <span key={e} className={`flex h-7 items-center justify-center rounded-md border ${i === 0 ? "border-brand-400 bg-brand-50" : "border-gray-100"}`}>
            {e}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-lg bg-brand-50 p-2">
        <Stamp className="size-5" />
        <span className="flex flex-col">
          <span className="text-[10px] font-bold text-brand-800">Programa pronto!</span>
          <span className="text-[8px] text-brand-800/80">Compartilhe com seus clientes</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- Registrar visita (etapa 2) ---------- */
export function ScanScreen() {
  // Padrão determinístico de "QR Code" decorativo
  const cells = Array.from({ length: 49 }, (_, i) => (i * 7 + (i % 5) * 3) % 4 !== 0);
  return (
    <div className="flex h-full flex-col bg-[#141413]">
      <TopBar title="Registrar visita" dark />
      <div className="flex flex-1 flex-col items-center justify-center gap-5">
        <div className="relative size-40">
          {["top-0 left-0 border-t-[3px] border-l-[3px] rounded-tl-xl", "top-0 right-0 border-t-[3px] border-r-[3px] rounded-tr-xl", "bottom-0 left-0 border-b-[3px] border-l-[3px] rounded-bl-xl", "bottom-0 right-0 border-b-[3px] border-r-[3px] rounded-br-xl"].map((c) => (
            <span key={c} className={`absolute size-8 border-brand-400 ${c}`} />
          ))}
          <div className="absolute inset-7 grid grid-cols-7 gap-[3px] rounded-md bg-white p-2">
            {cells.map((on, i) => (
              <span key={i} className={on ? "bg-ink" : ""} />
            ))}
          </div>
          <span className="absolute inset-x-5 top-1/2 h-0.5 bg-brand-400 shadow-[0_0_12px_2px_rgb(24_181_116/0.7)]" />
        </div>
        <p className="text-[10px] text-white/70">Aponte para o QR Code do cliente</p>
      </div>
      <div className="mx-4 mb-6 flex items-center gap-2 rounded-xl bg-white p-3">
        <Avatar initials="AP" />
        <span className="flex flex-col">
          <span className="text-[10px] font-bold">Ana Paula Silva</span>
          <span className="text-[8px] text-gray-600">Café Central, 8 de 10 visitas</span>
        </span>
        <span className="ml-auto rounded-md bg-brand-400 px-2 py-1.5 text-[8px] font-bold text-white">Confirmar</span>
      </div>
    </div>
  );
}

/* ---------- Recompensa conquistada (etapa 3) ---------- */
export function RewardScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-gradient-to-b from-reward-50 to-white px-5 pt-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-reward-400 text-[28px] shadow-[0_12px_28px_-8px_rgb(245_158_11/0.7)]">
        🏆
      </span>
      <p className="mt-4 font-display text-[16px] leading-tight font-bold">Recompensa conquistada!</p>
      <p className="mt-1 text-[9px] text-gray-600">Ana Paula Silva completou 10 visitas</p>
      <div className="mt-5 w-full rounded-xl border border-reward-100 bg-white p-3 shadow-elevation-1">
        <p className="text-[12px] font-bold">☕ 1 café grátis</p>
        <p className="text-[8px] text-gray-600">Café Central, válido até 30/04</p>
      </div>
      <span className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg bg-brand-400 py-2.5 text-[10px] font-bold text-white">
        <Icon name="check" className="size-3" strokeWidth={3} />
        Confirmar resgate
      </span>
      <span className="mt-2 text-[9px] font-semibold text-gray-600">Lembrar depois</span>
    </div>
  );
}

/* ---------- Clientes (painel) ---------- */
export function ClientsScreen() {
  const clients: [string, string, keyof typeof avatarColors, string, number, boolean?][] = [
    ["AP", "Ana Paula Silva", "green", "Hoje, 14h32", 10, true],
    ["PM", "Pedro Martins", "blue", "Ontem, 10h15", 9],
    ["JL", "Júlia Lima", "purple", "08/04, 16h20", 7],
    ["CM", "Carlos Mota", "amber", "07/04, 9h05", 1],
    ["RS", "Renata Santos", "green", "06/04, 11h48", 5],
    ["BF", "Bruno Freitas", "blue", "02/04, 18h30", 3],
  ];
  return (
    <>
      <div className="flex flex-col gap-3 px-4 pt-9">
        <p className="text-center text-[11px] font-bold">Clientes</p>
        <div className="flex items-center gap-2">
          <span className="flex flex-1 items-center gap-1.5 rounded-lg bg-gray-50 px-2 py-2 text-[9px] text-gray-400">
            <Icon name="search" className="size-3" />
            Buscar por nome ou telefone
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-brand-400 text-white">
            <Icon name="plus" className="size-3.5" />
          </span>
        </div>
        <div className="flex gap-1.5 text-[8px] font-bold">
          <span className="rounded-full bg-brand-400 px-2 py-1 text-white">Todos</span>
          <span className="rounded-full bg-reward-50 px-2 py-1 text-reward-800">🏆 Recompensa</span>
          <span className="rounded-full bg-gray-50 px-2 py-1 text-gray-600">⚡ Próximos</span>
        </div>
        <ul className="flex flex-col gap-2.5">
          {clients.map(([ini, name, color, when, visits, reward]) => (
            <li key={name} className="flex items-center gap-2">
              <Avatar initials={ini} color={color} />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[10px] font-semibold">{name}</span>
                <span className="text-[8px] text-gray-600">{when}</span>
              </span>
              {reward ? (
                <span className="ml-auto rounded-full bg-reward-50 px-1.5 py-0.5 text-[7px] font-bold text-reward-800">🏆 Resgatar</span>
              ) : (
                <span className="ml-auto flex w-10 flex-col items-end gap-1">
                  <span className="text-[8px] font-bold">{visits}/10</span>
                  <span className="h-1 w-full overflow-hidden rounded-full bg-gray-100">
                    <span className="block h-full rounded-full bg-brand-400" style={{ width: `${visits * 10}%` }} />
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="text-center text-[8px] text-gray-400">48 clientes cadastrados</p>
      </div>
      <BottomNav active="clientes" />
    </>
  );
}

/* ---------- Notificações (painel) ---------- */
export function NotificationsScreen() {
  const groups: [string, [string, string, string, keyof typeof avatarColors, boolean][]][] = [
    ["Hoje", [
      ["🏆", "Ana Paula atingiu a meta!", "Recompensa disponível", "amber", true],
      ["CM", "Carlos Mota se cadastrou", "Novo cliente pelo link de convite", "green", true],
    ]],
    ["Ontem", [
      ["PM", "Pedro está perto da meta", "9 de 10 visitas. Falta só 1", "blue", false],
      ["📊", "Resumo semanal", "48 visitas, 3 recompensas, 5 clientes novos", "purple", false],
    ]],
  ];
  return (
    <div className="flex flex-col gap-3 px-4 pt-9">
      <div className="flex items-center justify-between text-[9px]">
        <span className="flex items-center gap-0.5 text-gray-600">
          <Icon name="chevronLeft" className="size-3" /> Voltar
        </span>
        <span className="text-[11px] font-bold">Notificações</span>
        <span className="font-semibold text-brand-500">Ler tudo</span>
      </div>
      {groups.map(([label, items]) => (
        <div key={label} className="flex flex-col gap-2.5">
          <p className="text-[8px] font-bold tracking-[0.08em] text-gray-600 uppercase">{label}</p>
          {items.map(([ini, title, sub, color, unread]) => (
            <div key={title} className="flex items-start gap-2">
              <Avatar initials={ini} color={color} />
              <span className="flex flex-col">
                <span className="text-[10px] font-semibold">{title}</span>
                <span className="text-[8px] text-gray-600">{sub}</span>
              </span>
              {unread && <span className="mt-1.5 ml-auto size-1.5 shrink-0 rounded-full bg-brand-400" />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- Cartão fidelidade (componente "Loyalty Card") ---------- */
export function LoyaltyCard({ className = "" }: { className?: string }) {
  const stamps = ["filled", "filled", "filled", "filled", "filled", "filled", "empty", "empty", "empty", "reward"] as const;
  return (
    <div
      className={`relative w-[330px] overflow-hidden rounded-[24px] bg-brand-500 p-5 text-white shadow-elevation-brand ring-1 ring-white/25 ${className}`}
      role="img"
      aria-label="Cartão fidelidade do Café Central com 6 de 10 selos"
    >
      <span className="absolute -top-16 -right-16 size-44 rounded-full bg-white/[0.07]" aria-hidden="true" />
      <div className="relative flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-white/15 text-[9px] font-bold">Logo</span>
        <span className="font-display text-[17px] font-bold">Café Central</span>
        <span className="ml-auto rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold tracking-[0.08em] uppercase">Fidelidade</span>
      </div>
      <div className="relative mt-4 grid grid-cols-5 gap-2.5">
        {stamps.map((s, i) => (
          <Stamp key={i} surface="brand" state={s} className="size-11" />
        ))}
      </div>
      <div className="relative mt-4 flex items-end justify-between">
        <div>
          <p className="text-[13px] font-bold">🎁 1 café grátis ao completar</p>
          <p className="text-[11px] text-white/75">Ana Paula Silva, 6 de 10 visitas</p>
        </div>
        <span className="flex size-9 items-center justify-center rounded-lg bg-white text-brand-500">
          <Icon name="scan" className="size-4" />
        </span>
      </div>
    </div>
  );
}

/* ---------- Notificação push ---------- */
export function VisitToast({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl bg-white py-3 pr-5 pl-3 text-ink shadow-elevation-2 ${className}`}
      role="img"
      aria-label="Notificação: Ana voltou pela 9ª vez ao Café Central"
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand-500 text-white">
        <FideonSymbol className="size-6" />
      </span>
      <span className="flex flex-col">
        <span className="text-xs font-medium text-gray-600">Café Central</span>
        <span className="text-sm font-semibold">Ana voltou pela 9ª vez ☕</span>
      </span>
    </div>
  );
}

