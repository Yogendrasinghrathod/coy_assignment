import type { PublicProfile, SwipeAction } from "@/types";
import { connectDB } from "@/server/db";
import { MatchModel, ProfileModel, SwipeModel } from "@/server/models";

const CURRENT_USER_ID = "me";

function toPublic(profile: {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  location: string;
  interests: string[];
}): PublicProfile {
  return {
    id: profile.id,
    name: profile.name,
    age: profile.age,
    photo: profile.photo,
    bio: profile.bio,
    location: profile.location,
    interests: profile.interests,
  };
}

export async function getFeed(): Promise<PublicProfile[]> {
  await connectDB();
  const swiped = await SwipeModel.find({ userId: CURRENT_USER_ID })
    .select("profileId")
    .lean();
  const swipedIds = swiped.map((row) => row.profileId);

  const profiles = await ProfileModel.find({ id: { $nin: swipedIds } })
    .sort({ id: 1 })
    .lean();

  return profiles.map(toPublic);
}

export async function recordSwipe(profileId: string, action: SwipeAction) {
  await connectDB();

  if (action !== "like" && action !== "pass") {
    return { ok: false as const, error: "action must be like or pass" };
  }

  const profile = await ProfileModel.findOne({ id: profileId }).lean();
  if (!profile) {
    return { ok: false as const, error: "profile not found" };
  }

  const existing = await SwipeModel.findOne({
    userId: CURRENT_USER_ID,
    profileId,
  }).lean();

  if (existing) {
    const alreadyMatched = await MatchModel.exists({
      userId: CURRENT_USER_ID,
      profileId,
    });
    return {
      ok: true as const,
      matched: Boolean(alreadyMatched),
      match: alreadyMatched ? toPublic(profile) : null,
    };
  }

  await SwipeModel.create({
    userId: CURRENT_USER_ID,
    profileId,
    action,
  });

  const matched = action === "like" && profile.likedCurrentUser === true;
  if (matched) {
    await MatchModel.updateOne(
      { userId: CURRENT_USER_ID, profileId },
      { $setOnInsert: { userId: CURRENT_USER_ID, profileId } },
      { upsert: true },
    );
  }

  return {
    ok: true as const,
    matched,
    match: matched ? toPublic(profile) : null,
  };
}

export async function getMatches(): Promise<PublicProfile[]> {
  await connectDB();

  const rows = await MatchModel.find({ userId: CURRENT_USER_ID })
    .sort({ createdAt: -1 })
    .lean();
  const ids = rows.map((row) => row.profileId);
  if (ids.length === 0) return [];

  const profiles = await ProfileModel.find({ id: { $in: ids } }).lean();
  const byId = new Map(profiles.map((profile) => [profile.id, profile]));

  return ids
    .map((id) => byId.get(id))
    .filter((profile): profile is NonNullable<typeof profile> => Boolean(profile))
    .map(toPublic);
}

export async function resetDemo() {
  await connectDB();
  await Promise.all([
    SwipeModel.deleteMany({ userId: CURRENT_USER_ID }),
    MatchModel.deleteMany({ userId: CURRENT_USER_ID }),
  ]);
}
