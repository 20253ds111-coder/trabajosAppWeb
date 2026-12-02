//?Configuracion del servidor

import express from "express";
import cors from "cors";
import tareasRouter from "./service/TareasService.js";

const app = express();

// configuramos el puerto en el que se ejecutara
app.use(cors({origin: "*"}));
// para que pueda recibir datos en en json
app.use(express.json());

app.get("/", (req, res)=>{
  res.send(`Hola mundo, desde mi servidor en express`);
});

app.use("/tareas", tareasRouter);

export default app;