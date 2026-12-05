import express from "express";
import cors from "cors";
import tareasRouter from "./TareasService.js";
import partidasRouter from "./adivinanzas/PartidasService.js";
import inventarioRouter from "./inventario/InventarioService.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`Hola mundo, desde mi servidor en express`);
});

app.use("/tareas", tareasRouter);
app.use("/partidas", partidasRouter);
app.use("/inventario", inventarioRouter);

export default app;