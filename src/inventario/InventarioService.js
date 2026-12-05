import { Router } from 'express';

const inventarioRouter = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let nextId = inventario.reduce((max, item) => Math.max(max, item.id), 0) + 1;

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

function parseId(rawId) {
    if (!/^\d+$/.test(rawId)) {
        return null;
    }

    const id = Number.parseInt(rawId, 10);

    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

inventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});

inventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body ?? {};

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({
            error: "El nombre del objeto es obligatorio y debe ser un texto no vacío"
        });
    }

    if (typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo.trim().toUpperCase())) {
        return res.status(400).json({
            error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE"
        });
    }

    if (typeof cantidad !== "number" || !Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({
            error: "La cantidad es obligatoria y debe ser un número entero mayor a cero"
        });
    }

    if (typeof valor !== "number" || valor < 0) {
        return res.status(400).json({
            error: "El valor es obligatorio y no puede ser negativo"
        });
    }

    const nuevoObjeto = {
        id: nextId++,
        nombre: nombre.trim(),
        tipo: tipo.trim().toUpperCase(),
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    return res.status(201).json(nuevoObjeto);
});

inventarioRouter.patch("/:id/usar", (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El ID debe ser un número entero positivo válido" });
    }

    const index = inventario.findIndex((item) => item.id === id);
    if (index === -1) {
        return res.status(404).json({ error: `Objeto con id ${id} no encontrado en el inventario` });
    }

    const objeto = inventario[index];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ error: "No se puede utilizar un objeto con cantidad igual a cero" });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        const [eliminado] = inventario.splice(index, 1);
        return res.status(200).json({
            mensaje: `Has usado '${eliminado.nombre}'. Se agotó y fue eliminado del inventario`,
            objeto: eliminado
        });
    }

    return res.status(200).json({
        mensaje: `Has usado '${objeto.nombre}'`,
        objeto
    });
});

export default inventarioRouter;