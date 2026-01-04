import express from "express";
import cors from "cors";
import {
  createWindow,
  closeWindow,
  listWindows
} from "./windowManager.js";
import { computeSnap } from "./snapEngine.js";
import { getPrimaryScreen } from "./screen.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* =========================
   CREATE WINDOW (SNAP)
========================= */
app.post("/window", (req, res) => {
    const { url, snap } = req.body;
  
    if (!url || !snap)
      return res.status(400).json({ error: "url & snap required" });
  

    const screen = getPrimaryScreen();
    console.log("SNAP:", snap);
    console.log("SCREEN:", screen);

    const pos = computeSnap(snap, screen);
    console.log("POSITION:", pos);


  
    const id = createWindow({
      url,
      ...pos
    });
  
    res.json({ id, snap });
  });

/* =========================
   WINDOW MANAGEMENT
========================= */
app.delete("/window/:id", (req, res) => {
  res.json({ success: closeWindow(req.params.id) });
});

app.get("/windows", (req, res) => {
  res.json(listWindows());
});

app.listen(4449, "0.0.0.0", () => {
  console.log("Window Manager running on http://0.0.0.0:4449");
});
