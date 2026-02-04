import express from "express";
import cors from "cors";
import routes from "./routes.js";

const app = express();

app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  next();
});


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.use("/api", routes); 

export default app;
