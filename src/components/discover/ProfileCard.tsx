import { ProfilePhoto } from "@/components/discover/ProfilePhoto";
import type { PublicProfile } from "@/types";

export function ProfileCard({ profile }: { profile: PublicProfile }) {
  return (
    <article className="relative h-full w-full overflow-hidden rounded-[28px] bg-zinc-200 shadow-[0_12px_28px_rgba(22,20,28,0.14)]">
      <ProfilePhoto
        src={profile.photo}
        alt={profile.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

      <div className="stamp stamp-like">Like</div>
      <div className="stamp stamp-pass">Pass</div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="text-sm font-bold text-white/80">{profile.location}</p>
        <h2 className="font-[family-name:var(--font-outfit)] text-[32px] font-extrabold leading-none">
          {profile.name}, {profile.age}
        </h2>
        <p className="mt-2 text-[15px] font-semibold leading-snug text-white/90">
          {profile.bio}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {profile.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full bg-white/25 px-2.5 py-1 text-xs font-extrabold"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
