import { Router } from "express";

const router = Router();
router.get("/get", (req, res) => {
  res.status(200).send("Hello, World!");
});

router.post("/", (req, res) => {
  res.status(201).send("Created item");
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).send(`Updated item with id: ${id}`);
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).send(`Deleted item with id: ${id}`);
});

export default router;
