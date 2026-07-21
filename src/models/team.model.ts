import mongoose, { Schema, Document } from "mongoose";

export interface ITeam extends Document {
  name: string;
  title: string;
  description: string;
  profileImage: string;
}

const teamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    profileImage: {
      type: String,
      required: [true, "Profile image is required"],
    },
  },
  {
    timestamps: true,
  }
);

export const Team = mongoose.model<ITeam>("Team", teamSchema);