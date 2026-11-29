import { ProfilePhoto } from "@/components/discover/ProfilePhoto";
import type { PublicProfile } from "@/types";

export function ProfileCard({
  profile,
  likeOpacity = 0,
  passOpacity = 0,
}: {
  profile: PublicProfile;
  likeOpacity?: number;
  passOpacity?: number;
}) {
  return (
    <article className="relative h-full w-full overflow-hidden rounded-[28px] bg-zinc-200 shadow-[0_16px_40px_rgba(22,20,28,0.16)]">
      <ProfilePhoto
        src={profile.photo}
        alt={profile.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

      <div
        className="stamp stamp-like"
        style={{ opacity: likeOpacity, visibility: likeOpacity > 0.02 ? "visible" : "hidden" }}
      >
        Like
      </div>
      <div
        className="stamp stamp-pass"
        style={{ opacity: passOpacity, visibility: passOpacity > 0.02 ? "visible" : "hidden" }}
      >
        Pass
      </div>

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
              className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-extrabold backdrop-blur-sm"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
