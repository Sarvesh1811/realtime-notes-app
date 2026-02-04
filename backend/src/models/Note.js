import mongoose from "mongoose";

const collaboratorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  permission: { type: String, enum: ["view", "edit"], default: "view" }
});

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, default: "Untitled Note" },
    content: { type: String, default: "" },

    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    collaborators: [collaboratorSchema],

    isPublic: { type: Boolean, default: false },
    publicToken: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Note", noteSchema);
