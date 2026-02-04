import bcrypt from "bcrypt";
import User from "../../models/User.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "./auth.tokens.js";

export const registerUser = async ({ email, password, name, role }) => {
  const exists = await User.findOne({ email });
  if (exists) throw new Error("User already exists");

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    password: hashed,
    name,
    role: role || "editor",
  });

  return createAuthResponse(user);
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  return createAuthResponse(user);
};

const createAuthResponse = (user) => ({
  accessToken: generateAccessToken(user),
  refreshToken: generateRefreshToken(user),
  user: {
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role,
  },
});
