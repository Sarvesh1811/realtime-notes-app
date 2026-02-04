import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;
const HOST='127.0.0.1'

connectDB();

app.get("/", (req, res) => {
  res.json({ status: "Backend running with MongoDB" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
