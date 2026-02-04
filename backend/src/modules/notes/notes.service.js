import Note from "../../models/Note.model.js";

export const getUserNotes = async (userId, search) => {
  const query = {
    $or: [
      { ownerId: userId },
      { "collaborators.userId": userId },
    ],
  };

  if (search) {
    query.$and = [{
      $or: [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ],
    }];
  }

  return Note.find(query)
    .sort({ updatedAt: -1 })
    .populate("ownerId", "name email role");
};

export const createNote = async (userId, title) => {
  return Note.create({
    title,
    ownerId: userId,
  });
};

export const deleteNote = async (noteId, userId) => {
  const note = await Note.findById(noteId);
  if (!note) throw new Error("Note not found");
  if (note.ownerId.toString() !== userId) {
    throw new Error("Not authorized");
  }
  await note.deleteOne();
};

export const getNoteById = async (noteId, userId) => {
  const note = await Note.findById(noteId)
    .populate("ownerId", "name email role")
    .populate("collaborators.userId", "name email role");

  if (!note) throw new Error("Note not found");

  const isOwner = note.ownerId._id.toString() === userId;
  const isCollaborator = note.collaborators.some(
    (c) => c.userId._id.toString() === userId
  );

  if (!isOwner && !isCollaborator) {
    throw new Error("Access denied");
  }

  return note;
};

export const updateNote = async (noteId, userId, data) => {
  const note = await Note.findById(noteId);

  if (!note) throw new Error("Note not found");

  const isOwner = note.ownerId.toString() === userId;

  const collaborator = note.collaborators.find(
    (c) => c.userId.toString() === userId
  );

  if (!isOwner && (!collaborator || collaborator.permission !== "edit")) {
    throw new Error("No edit permission");
  }

  if (data.title !== undefined) note.title = data.title;
  if (data.content !== undefined) note.content = data.content;

  await note.save();
  return note;
};
