import profiles from "@/data/profiles.json";
import { connectDB } from "@/server/db";
import { ProfileModel } from "@/server/models";
import type { Profile } from "@/types";

export async function seedProfiles() {
  await connectDB();
  const docs = profiles as Profile[];

  await Promise.all(
    docs.map((profile) =>
      ProfileModel.updateOne({ id: profile.id }, { $set: profile }, { upsert: true }),
    ),
  );

  return ProfileModel.countDocuments();
}
