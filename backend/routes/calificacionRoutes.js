import express from "express";

import {
    crearCalificacion,
    listarHistorial,
    obtenerHistorialAlumno
} from "../controllers/calificacionController.js";

import {
    verificarToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    verificarToken,
    crearCalificacion
);

router.get(
    "/alumno/:id",
    verificarToken,
    obtenerHistorialAlumno
);

router.get(
    "/",
    verificarToken,
    listarHistorial
);

export default router;