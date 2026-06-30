import mongoose, { Schema, Document } from "mongoose";

export interface ISubmission extends Document {
  email: string;
  message: string;
  platform?: string;
  has_whatsapp_link?: string;
  has_payment_ask?: string;
  company_name?: string;
  promises?: string[];
  user_opinion?: string;
  college?: string;
  status: string;
  label?: string;
  redFlags?: string[];
  embedding_pushed: boolean;
  coins_awarded: boolean;
  createdAt: Date;
}

const SubmissionSchema = new Schema<ISubmission>({
  email: { type: String, required: true },
  message: { type: String, required: true },
  platform: String,
  has_whatsapp_link: String,
  has_payment_ask: String,
  company_name: String,
  promises: [String],
  user_opinion: String,
  college: String,
  status: { type: String, default: "pending" },
  label: String,
  redFlags: [String],
  embedding_pushed: { type: Boolean, default: false },
  coins_awarded: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Submission ||
  mongoose.model<ISubmission>("Submission", SubmissionSchema);
