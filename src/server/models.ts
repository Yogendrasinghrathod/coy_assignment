import mongoose, { Schema } from "mongoose";

const profileSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    photo: { type: String, required: true },
    bio: { type: String, required: true },
    location: { type: String, required: true },
    interests: { type: [String], default: [] },
    likedCurrentUser: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const swipeSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    profileId: { type: String, required: true },
    action: { type: String, enum: ["like", "pass"], required: true },
  },
  { timestamps: true },
);

swipeSchema.index({ userId: 1, profileId: 1 }, { unique: true });

const matchSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    profileId: { type: String, required: true },
  },
  { timestamps: true },
);

matchSchema.index({ userId: 1, profileId: 1 }, { unique: true });

export const ProfileModel =
  mongoose.models.Profile ?? mongoose.model("Profile", profileSchema);

export const SwipeModel =
  mongoose.models.Swipe ?? mongoose.model("Swipe", swipeSchema);

export const MatchModel =
  mongoose.models.Match ?? mongoose.model("Match", matchSchema);
