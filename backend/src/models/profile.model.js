import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  starLevel: { type: String },        // e.g., "7★"
  ratingPoints: { type: String },     // e.g., "3355"
  globalRank: { type: String },
  contestsParticipated: { type: String },
  badges: [{ type: String }],         // array of badge titles
  numberOfBadges: { type: Number },
  country: { type: String },
  studentOrPro: { type: String },
  institution: { type: String },
  proPlan: { type: String },
  scrapedAt: { type: Date, default: Date.now } // timestamp
});

export default mongoose.model("Profile", ProfileSchema);
