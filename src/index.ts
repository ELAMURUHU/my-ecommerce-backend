import express from "express";
import type { Request, Response } from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "E-Commerce API running with TypeScript 🚀" });
});

app.listen(5000, () => console.log("Server started on port 5000"));
