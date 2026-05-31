import {
    obtenerAlumnos
} from "../services/alumnoService.js";

export async function listarAlumnos(
    req,
    res
) {

    try {

        const alumnos =
            await obtenerAlumnos();

        res.json(alumnos);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

}