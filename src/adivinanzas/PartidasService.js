import { Router } from 'express';

const partidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let nextId = partidas.reduce((max, partida) => Math.max(max, partida.id), 0) + 1;

function parseId(rawId) {
    if (!/^\d+$/.test(rawId)) {
        return null;
    }

    const id = Number.parseInt(rawId, 10);

    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

partidasRouter.get('/', (req, res) => {
    res.status(200).json(partidas);
});

partidasRouter.post("/", (req, res) => {
    const jugador = req.body?.jugador;

    if (typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({
            error: "El nombre del jugador es obligatorio y debe ser un texto no vacío"
        });
    }

    const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: nextId++,
        jugador: jugador.trim(),
        numeroSecreto: numeroAleatorio,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    return res.status(201).json(nuevaPartida);
});

partidasRouter.patch("/:id/adivinar", (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El ID debe ser un número entero positivo válido" });
    }

    const partida = partidas.find((p) => p.id === id);
    if (!partida) {
        return res.status(404).json({ error: `Partida con id ${id} no encontrada` });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ error: "No se puede jugar en una partida que ya está FINALIZADA" });
    }

    const { numero } = req.body ?? {};

    if (typeof numero !== "number" || !Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ error: "El número es obligatorio y debe ser un entero entre 1 y 10" });
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es mayor",
            partida
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es menor",
            partida
        });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        mensaje: "¡Felicidades! Has adivinado el número secreto",
        partida
    });
});

export default partidasRouter;