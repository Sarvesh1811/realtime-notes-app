import { getUserNotes, createNote, deleteNote } from "./notes.service.js";
import { getNoteById } from "./notes.service.js";
import { updateNote } from "./notes.service.js";


export const update = async (req, res) => {
  try {
    const note = await updateNote(
      req.params.id,
      req.user._id.toString(),
      req.body
    );
    res.json(note);
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};

export const getNote = async (req, res) => {
  try {
    const note = await getNoteById(req.params.id, req.user._id.toString());
    res.json(note);
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await getUserNotes(req.user._id, req.query.search);
    res.json(notes);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const create = async (req, res) => {
  try {
    const note = await createNote(req.user._id, req.body.title || "Untitled Note");
    res.status(201).json(note);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteNote(req.params.id, req.user._id.toString());
    res.json({ message: "Note deleted" });
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};
