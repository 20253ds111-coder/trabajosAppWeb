import { Router } from 'express';

const tareasRouter = Router();
const tareas = [
    {
        id: 1,
        nombre: "Tarea 1",
        completada: false
    }
];
let nextId = tareas.reduce((max, tarea) => Math.max(max, tarea.id), 0) + 1;
function parseId(rawId) {
    if (!/^\d+$/.test(rawId)) {
        return null;
    }

    const id = Number.parseInt(rawId, 10);

    return Number.isSafeInteger(id) && id > 0 ? id : null;

}



//Servicios
//Obtener Todos
tareasRouter.get('/',(req,res)=>{
    res.status(200).json(tareas);
});

//Actualizar Tarea
tareasRouter.patch("/:id", (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El ID debe ser un número entero positivo válido" });
    }
    const { nombre, completada } = req.body ?? {};

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre es obligatorio y debe ser un texto no vacío" });
    }

    if (typeof completada !== "boolean") {
        return res.status(400).json({ error: "El estado 'completada' es obligatorio y debe ser booleano (true/false)" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ error: `Tarea con id ${id} no encontrada` });
    }

    tarea.nombre = nombre.trim();
    tarea.completada = completada;

    return res.status(200).json(tarea);
});

//Eliminar Tarea
tareasRouter.delete("/:id", (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El ID debe ser un número entero positivo válido" });
    }

    const index = tareas.findIndex((t) => t.id === id);
    if (index === -1) {
        return res.status(404).json({ error: `Tarea con id ${id} no encontrada` });
    }

    const [eliminada] = tareas.splice(index, 1);
    return res.status(200).json({
        mensaje: `Tarea con id ${id} eliminada correctamente`,
        tarea: eliminada
    });
});

//Crear Tarea
tareasRouter.post("/", (req, res) => {
    const tit = req.body?.nombre ?? req.body?.titulo;

    if (typeof tit !== "string" || tit.trim() === "") {
        return res.status(400).json({
            error: "El titulo o nombre de la tarea es obligatorio y debe ser un texto no vacio"
        });
    }

    const nuevaTarea = {
        id: nextId++,
        nombre: tit.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);
    return res.status(201).json(nuevaTarea);
});
export default tareasRouter;