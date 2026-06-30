import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  coins: number;
  submissions_count: number;
  verified_count: number;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, unique: true, required: true },
  coins: { type: Number, default: 0 },
  submissions_count: { type: Number, default: 0 },
  verified_count: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User ||
  mongoose.model<IUser>("User", UserSchema);
