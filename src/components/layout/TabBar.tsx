import type { ReactNode } from "react";

export type AppTab = "home" | "discover";

export function TabBar({
  tab,
  onChange,
}: {
  tab: AppTab;
  onChange: (tab: AppTab) => void;
}) {
  return (
    <nav className="grid grid-cols-2 border-t border-zinc-100 bg-white px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2">
      <TabButton
        active={tab === "home"}
        label="Home"
        onClick={() => onChange("home")}
        icon={
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M12 3.2 3.5 10.2V21h6.2v-6.3h4.6V21H20.5V10.2L12 3.2Z" />
          </svg>
        }
      />
      <TabButton
        active={tab === "discover"}
        label="Discover"
        onClick={() => onChange("discover")}
        icon={
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M12 2.5A9.5 9.5 0 1 0 21.5 12 9.51 9.51 0 0 0 12 2.5Zm3.7 5.1-1.6 5.1-5.1 1.6 1.6-5.1 5.1-1.6Z" />
          </svg>
        }
      />
    </nav>
  );
}

function TabButton({
  active,
  label,
  icon,
  onClick,
}: {
  active: boolean;
  label: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-xs font-extrabold transition ${
        active ? "text-coy-pink" : "text-zinc-400"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
