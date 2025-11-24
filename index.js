import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Faceless Factory V2 backend running");
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
