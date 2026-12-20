"use client";

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  accent = "bg-[var(--gg-accent)] text-[var(--gg-on-accent)] active:bg-[var(--gg-accent-dark)]",
  base = "bg-white/[0.07] text-zinc-400",
  small = false,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  accent?: string;
  base?: string;
  small?: boolean;
}) {
  return (
    <div className={`grid gap-1 rounded-2xl p-1 ${base}`} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-label={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`${small ? "min-h-9 px-1 text-[11px]" : "min-h-11 px-2 text-xs"} rounded-xl font-black transition active:scale-[0.97] ${
            value === option ? accent : "hover:text-[var(--gg-text,#ffffff)]"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-1.5 text-[11px] font-black uppercase tracking-[0.14em] opacity-55">{children}</p>;
}

export function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

