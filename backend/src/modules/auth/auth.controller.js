import { registerUser, loginUser } from "./auth.service.js";

export const register = async (req, res) => {
  try {
    const data = await registerUser(req.body);
    res.status(201).json(data);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const data = await loginUser(req.body);
    res.json(data);
  } catch (e) {
    res.status(401).json({ message: e.message });
  }
};

export const logout = async (req, res) => {
  res.status(200).json({ message: "Logged out" });
};
