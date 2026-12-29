import { Icon, StarIcon } from "./icon";

type StampState = "filled" | "empty" | "reward";

/**
 * Selo de visita — o "carimbo" digital da IDV.
 * `surface="brand"` é a versão para fundos verdes (selo branco, check verde);
 * `surface="light"` é a versão para fundos claros (selo verde, check branco).
 */
export function Stamp({
  state = "filled",
  surface = "light",
  className = "size-7",
  animate = false,
  delay = 0,
}: {
  state?: StampState;
  surface?: "brand" | "light";
  className?: string;
  animate?: boolean;
  delay?: number | string;
}) {
  const styles: Record<StampState, string> =
    surface === "brand"
      ? {
          filled: "bg-white text-brand-500",
          empty: "bg-white/20 ring-1 ring-white/40 ring-inset",
          reward: "bg-reward-400 text-ink",
        }
      : {
          filled: "bg-brand-500 text-white",
          empty: "bg-white ring-[1.5px] ring-brand-200 ring-inset",
          reward: "bg-reward-400 text-ink",
        };

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full ${styles[state]} ${className} ${animate ? "animate-stamp" : ""}`}
      style={animate ? { animationDelay: typeof delay === "number" ? `${delay}ms` : delay } : undefined}
      aria-hidden="true"
    >
      {state === "filled" && <Icon name="check" className="size-[52%]" strokeWidth={3} />}
      {state === "reward" && <StarIcon className="size-[50%]" />}
    </span>
  );
}
