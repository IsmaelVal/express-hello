import express from "express";
import morgan from "morgan";
import helloRouter from "./routes/hello.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(express.json());

app.use("/hello", helloRouter);

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Express Hello API up" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
