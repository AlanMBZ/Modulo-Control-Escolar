import {
    registrarCalificacion,
    obtenerHistorial,
    obtenerHistorialPorAlumno
} from "../services/calificacionService.js";

export async function crearCalificacion(req, res) {

    try {

        const resultado =
            await registrarCalificacion(
                req.body
            );

        res.status(201).json(resultado);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

}

export async function listarHistorial(req, res) {

    try {

        const historial =
            await obtenerHistorial();

        res.json(historial);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

}

export async function obtenerHistorialAlumno(
    req,
    res
) {

    try {

        const resultado =
            await obtenerHistorialPorAlumno(
                req.params.id
            );

        res.json(resultado);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

}