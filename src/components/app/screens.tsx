/**
 * Telas do app Fideon recriadas em HTML a partir do Figma (página "Telas").
 * São ilustrações: todo o conteúdo fica oculto para leitores de tela pelo
 * <Phone role="img" aria-label>, que descreve a tela inteira.
 */
import Image from "next/image";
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
    <div className="flex items-center justify-between px-4 pt-11">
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
export function ProfileScreen({
  client = "Ana Paula Silva",
  initials = "AP",
  visits = 9,
  reward = "1 café grátis",
  goal = 10,
}: {
  client?: string;
  initials?: string;
  visits?: number;
  reward?: string;
  goal?: number;
}) {
  const left = goal - visits;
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
          <Avatar initials={initials} className="size-11 text-[13px] ring-2 ring-white/40" />
          <span className="mt-1 text-[13px] font-bold">{client}</span>
          <span className="text-[9px] text-white/75">Cliente desde mar 2025</span>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-4 pt-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-gray-600">Progresso</p>
            <p className="font-display text-[15px] font-bold tabular-nums">
              {visits}
              <span className="text-[10px] text-gray-600"> /{goal}</span>
            </p>
          </div>
          <span className="rounded-full bg-reward-50 px-2 py-0.5 text-[8px] font-bold text-reward-800">
            {left <= 0 ? "Prêmio liberado!" : left === 1 ? "Falta 1!" : `Faltam ${left}`}
          </span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: goal }, (_, i) => (
            <Stamp key={i} state={i < visits ? "filled" : "empty"} className="size-[18px] transition-colors duration-300" />
          ))}
        </div>
        <p className="text-center text-[9px] text-gray-600">🎁 {reward} ao completar</p>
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
    <div className="flex flex-col gap-3 px-4 pt-12">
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
/**
 * Câmera do caixa ao vivo: a imagem da cafeteria entra em foco, a mão treme
 * de leve, a mira encontra o QR Code do cliente, trava em verde e a visita é
 * confirmada. O ciclo se repete a cada 7 s, como um vídeo em loop.
 * Coordenadas da mira = posição do QR Code na foto (public/media/scan-cafe.png).
 */
export function ScanScreen() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-black text-white">
      {/* Imagem da câmera + mira (se movem juntas, como a câmera na mão) */}
      <div className="absolute inset-0 animate-cam-hand motion-reduce:animate-none">
        <div className="absolute inset-0 animate-cam-focus motion-reduce:animate-none">
          <Image
            src="/media/scan-cafe.png"
            alt=""
            fill
            sizes="300px"
            className="object-cover object-[45%_50%]"
          />
        </div>
        {/* Mira: começa grande e "fecha" sobre o QR Code */}
        <div className="absolute top-[28.5%] left-[17%] h-[32%] w-[66%] animate-cam-lock motion-reduce:animate-none">
          {["top-0 left-0 border-t-[3px] border-l-[3px] rounded-tl-lg", "top-0 right-0 border-t-[3px] border-r-[3px] rounded-tr-lg", "bottom-0 left-0 border-b-[3px] border-l-[3px] rounded-bl-lg", "bottom-0 right-0 border-b-[3px] border-r-[3px] rounded-br-lg"].map((c) => (
            <span key={c} className={`absolute size-[22%] border-white animate-cam-corner motion-reduce:animate-none motion-reduce:border-brand-400 ${c}`} />
          ))}
          <span className="absolute inset-x-[6%] top-1/2 h-0.5 animate-cam-line bg-brand-400 shadow-[0_0_12px_2px_rgb(24_181_116/0.8)] motion-reduce:hidden" />
        </div>
      </div>
      {/* Escurece levemente as bordas, como a interface de câmera do celular */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(0_0_0/0.45))]" />

      <div className="relative">
        <TopBar title="Registrar visita" dark />
      </div>
      <p className="relative mx-auto mt-3 rounded-full bg-black/45 px-3 py-1 text-[9px] font-medium backdrop-blur-sm">
        Aponte para o QR Code do cliente
      </p>

      {/* Visita confirmada: sobe depois que a mira trava */}
      <div className="relative mx-3 mt-auto mb-7 flex animate-cam-result items-center gap-2 rounded-xl bg-white p-2.5 text-ink shadow-elevation-2 motion-reduce:animate-none">
        <Avatar initials="AP" />
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[10px] font-bold">Ana Paula Silva</span>
          <span className="text-[8px] text-gray-600">Selo 8 de 10 no cartão</span>
        </span>
        <span className="ml-auto flex items-center gap-1 rounded-md bg-brand-400 px-2 py-1.5 text-[8px] font-bold text-white">
          <Icon name="check" className="size-2.5" strokeWidth={3} />
          Registrada
        </span>
      </div>
    </div>
  );
}

/* ---------- Recompensa conquistada (etapa 3) ---------- */
export function RewardScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-gradient-to-b from-reward-50 to-white px-5 pt-20 text-center">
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
export type ClientsFilter = "todos" | "proximos";

export function ClientsScreen({ filter = "todos" }: { filter?: ClientsFilter }) {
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
      <div className="flex flex-col gap-3 px-4 pt-12">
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
          <span className={`rounded-full px-2 py-1 transition-colors ${filter === "todos" ? "bg-brand-400 text-white" : "bg-gray-50 text-gray-600"}`}>Todos</span>
          <span className="rounded-full bg-reward-50 px-2 py-1 text-reward-800">🏆 Recompensa</span>
          <span className={`rounded-full px-2 py-1 transition-colors ${filter === "proximos" ? "bg-brand-400 text-white" : "bg-gray-50 text-gray-600"}`}>⚡ Perto do prêmio</span>
        </div>
        <ul className="flex flex-col gap-2.5">
          {clients.map(([ini, name, color, when, visits, reward]) => (
            <li
              key={name}
              className={`flex items-center gap-2 transition-opacity duration-300 ${filter === "proximos" && (visits < 7 || reward) ? "opacity-25" : ""}`}
            >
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
                    <span
                      className="block h-full origin-left animate-fill rounded-full bg-brand-400"
                      style={{ width: `${visits * 10}%`, animationDelay: `${250 + visits * 40}ms` }}
                    />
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
    <div className="flex flex-col gap-3 px-4 pt-12">
      <div className="flex items-center justify-between text-[9px]">
        <span className="flex items-center gap-0.5 text-gray-600">
          <Icon name="chevronLeft" className="size-3" /> Voltar
        </span>
        <span className="text-[11px] font-bold">Notificações</span>
        <span className="font-semibold text-brand-500">Ler tudo</span>
      </div>
      {groups.map(([label, items], g) => (
        <div key={label} className="flex flex-col gap-2.5">
          <p className="text-[8px] font-bold tracking-[0.08em] text-gray-600 uppercase">{label}</p>
          {items.map(([ini, title, sub, color, unread], i) => (
            <div
              key={title}
              className="flex animate-rise items-start gap-2"
              style={{ animationDelay: `${450 + (g * 2 + i) * 130}ms` }}
            >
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
export function LoyaltyCard({
  className = "",
  store = "Café Central",
  reward = "1 café grátis",
  client = "Ana Paula Silva",
  color = "bg-brand-500",
  visits = 6,
  goal = 10,
  introDelay,
  introStep = 120,
  freshIndex,
}: {
  className?: string;
  store?: string;
  reward?: string;
  client?: string;
  /** Classe de fundo do cartão (cada negócio personaliza a sua). */
  color?: string;
  visits?: number;
  goal?: number;
  /** Se definido, os selos já preenchidos são carimbados em sequência a partir deste atraso (ms). */
  introDelay?: number;
  introStep?: number;
  /** Selo recém-carimbado pela pessoa: anima sem atraso. */
  freshIndex?: number;
}) {
  const complete = visits >= goal;
  return (
    <div className={`relative w-[330px] overflow-hidden rounded-[24px] p-5 text-white ring-1 ring-white/25 transition-colors duration-500 ${color} ${className}`}>
      <span className="absolute -top-16 -right-16 size-44 rounded-full bg-white/[0.07]" aria-hidden="true" />
      <div className="relative flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-white/15 text-[9px] font-bold">Logo</span>
        <span className="font-display text-[17px] font-bold">{store}</span>
        <span className="ml-auto rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold tracking-[0.08em] uppercase">Fidelidade</span>
      </div>
      <div className="relative mt-4 grid grid-cols-5 gap-2.5">
        {Array.from({ length: goal }, (_, i) => {
          const last = i === goal - 1;
          const filled = i < visits;
          if (last) {
            return (
              <span key={i} className="relative size-11">
                <Stamp surface="brand" state="reward" className={`absolute inset-0 size-11 transition-[opacity,scale] duration-300 ${complete ? "" : "opacity-50"}`} animate={complete} delay={0} />
                {complete && <span aria-hidden="true" className="absolute -inset-1 animate-ping rounded-full bg-reward-400/40 [animation-iteration-count:2]" />}
              </span>
            );
          }
          if (!filled) return <Stamp key={i} surface="brand" state="empty" className="size-11" />;
          const delay = i === freshIndex ? 0 : introDelay !== undefined ? introDelay + i * introStep : undefined;
          return (
            <span key={i} className="relative size-11">
              <Stamp surface="brand" state="empty" className="absolute inset-0 size-11" />
              <Stamp surface="brand" state="filled" className="absolute inset-0 size-11" animate={delay !== undefined} delay={delay ?? 0} />
            </span>
          );
        })}
      </div>
      <div className="relative mt-4 flex items-end justify-between">
        <div>
          <p className="text-[13px] font-bold">{complete ? `🎉 ${reward} liberado!` : `🎁 ${reward} ao completar`}</p>
          <p className="text-[11px] text-white/75 tabular-nums">
            {client}, {Math.min(visits, goal)} de {goal} visitas
          </p>
        </div>
        <span className="flex size-9 items-center justify-center rounded-lg bg-white text-ink">
          <Icon name="scan" className="size-4" />
        </span>
      </div>
    </div>
  );
}

/* ---------- Notificação push ---------- */
export function VisitToast({
  className = "",
  store = "Café Central",
  message = "Ana voltou pela 9ª vez ☕",
}: {
  className?: string;
  store?: string;
  message?: string;
}) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl bg-white/95 py-3 pr-5 pl-3 text-ink shadow-elevation-2 backdrop-blur ${className}`}>
      <span className="flex size-10 items-center justify-center rounded-xl bg-white shadow-elevation-1">
        <FideonSymbol className="w-7" />
      </span>
      <span className="flex flex-col">
        <span className="flex justify-between gap-4 text-xs font-medium text-gray-600">{store}<span>agora</span></span>
        <span className="text-sm font-semibold">{message}</span>
      </span>
    </div>
  );
}

