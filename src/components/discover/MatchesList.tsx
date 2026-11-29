import { ProfilePhoto } from "@/components/discover/ProfilePhoto";
import type { PublicProfile } from "@/types";

export function MatchesList({
  matches,
  resetting,
  onBack,
  onReset,
}: {
  matches: PublicProfile[];
  resetting?: boolean;
  onBack: () => void;
  onReset: () => void;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <header className="flex items-center gap-3 px-4 pt-4 pb-2">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-lg font-black"
          aria-label="Back to discover"
        >
          ←
        </button>
        <div>
          <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold leading-none">
            Matches
          </h1>
          <p className="text-xs font-bold text-zinc-500">Only mutual likes appear here</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {matches.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-coy-pink/10 text-3xl">
              ♥
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-2xl font-extrabold">
              No matches yet
            </h2>
            <p className="mt-2 text-sm font-semibold text-zinc-500">
              A match only happens when you both like each other. People who liked you stay hidden until then.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 pt-2">
            {matches.map((match) => (
              <li key={match.id} className="overflow-hidden rounded-3xl bg-zinc-100 shadow-sm">
                <div className="relative aspect-[3/4]">
                  <ProfilePhoto
                    src={match.photo}
                    alt={match.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-coy-yellow">
                      It&apos;s a match
                    </p>
                    <p className="font-extrabold leading-tight">
                      {match.name}, {match.age}
                    </p>
                    <p className="text-[11px] font-semibold text-white/80">{match.location}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="px-4 pb-[max(12px,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={onReset}
          disabled={resetting}
          className="w-full rounded-full border border-zinc-200 py-3 text-sm font-extrabold text-zinc-600 disabled:opacity-50"
        >
          {resetting ? "Resetting…" : "Reset demo"}
        </button>
      </div>
    </div>
  );
}
