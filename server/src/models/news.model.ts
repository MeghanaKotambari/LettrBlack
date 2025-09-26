import { Schema, model, Document } from "mongoose";
export interface Inews extends Document {
  title: String;
  description: String;
  source: String;
  link: String;
  createdAt: Date;
}
const newsSchema = new Schema<Inews>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
export const news = model<Inews>("News", newsSchema);
