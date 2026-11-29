import { ProfilePhoto } from "@/components/discover/ProfilePhoto";
import type { PublicProfile } from "@/types";

export function MatchModal({
  match,
  onKeepSwiping,
  onViewMatches,
}: {
  match: PublicProfile;
  onKeepSwiping: () => void;
  onViewMatches: () => void;
}) {
  return (
    <div className="absolute inset-0 z-30 flex items-end justify-center bg-black/45 p-4 pb-6">
      <div className="w-full overflow-hidden rounded-[28px] bg-coy-pink px-5 pt-6 pb-5 text-white shadow-2xl">
        <p className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-white/80">
          Both of you liked each other
        </p>
        <h2 className="mt-1 text-center font-[family-name:var(--font-outfit)] text-[40px] font-extrabold leading-none">
          It&apos;s a match!
        </h2>

        <div className="relative mx-auto mt-7 mb-6 h-28 w-52">
          <div className="absolute left-2 top-0 flex h-[104px] w-[104px] items-center justify-center rounded-full bg-[#ffd9a8] text-2xl font-black text-coy-ink ring-4 ring-white">
            You
          </div>
          <div className="absolute right-2 top-0 overflow-hidden rounded-full ring-4 ring-white">
            <ProfilePhoto
              src={match.photo}
              alt={match.name}
              className="h-[104px] w-[104px] object-cover"
            />
          </div>
          <div className="absolute left-1/2 top-9 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white text-xl text-coy-pink shadow-md">
            ♥
          </div>
        </div>

        <p className="mb-5 text-center text-sm font-bold text-white/90">
          You and {match.name} both swiped right. They only know because it&apos;s mutual.
        </p>

        <button
          type="button"
          onClick={onViewMatches}
          className="w-full rounded-full bg-white py-3.5 text-base font-extrabold text-coy-pink"
        >
          See matches
        </button>
        <button
          type="button"
          onClick={onKeepSwiping}
          className="mt-2 w-full rounded-full py-3 text-sm font-extrabold text-white/90"
        >
          Keep swiping
        </button>
      </div>
    </div>
  );
}
