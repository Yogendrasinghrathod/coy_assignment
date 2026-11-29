export function EmptyFeed({ onViewMatches }: { onViewMatches: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-coy-yellow text-2xl">
        ✦
      </div>
      <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-coy-ink">
        That&apos;s everyone for now.
      </h2>
      <p className="mt-2 text-[15px] font-semibold leading-relaxed text-zinc-500">
        You&apos;ve swiped through the whole feed. Profiles you passed or liked won&apos;t show up again.
      </p>
      <button
        type="button"
        onClick={onViewMatches}
        className="mt-6 rounded-full bg-coy-pink px-6 py-3 text-sm font-extrabold text-white"
      >
        See your matches
      </button>
    </div>
  );
}
