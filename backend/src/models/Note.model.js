import mongoose from "mongoose";

const collaboratorSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    permission: { type: String, enum: ["view", "edit"], default: "view" },
  },
  { timestamps: true }
);

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, default: "" },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    isPublic: { type: Boolean, default: false },
    publicToken: { type: String },

    collaborators: [collaboratorSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Note", noteSchema);
