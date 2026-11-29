export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const text = size === "sm" ? "text-[22px]" : "text-[28px]";
  const dot = size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5";

  return (
    <div className={`flex items-end gap-0.5 font-black tracking-tight text-coy-ink ${text}`}>
      <span className="leading-none">coy</span>
      <span className={`mb-1 inline-block rounded-full bg-coy-pink ${dot}`} />
    </div>
  );
}
