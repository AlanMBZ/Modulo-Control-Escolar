import { getConnection } from "../database/connection.js";
import EvaluacionFactory from "../factories/EvaluacionFactory.js";

export async function registrarCalificacion(data) {

    const evaluacion =
        EvaluacionFactory.crearEvaluacion(
            data.tipo,
            data.calificacion
        );

    const connection =
        await getConnection();

    await connection
        .request()
        .input(
            "alumno_id",
            data.alumnoId
        )
        .input(
            "materia_id",
            data.materiaId
        )
        .input(
            "docente_id",
            data.docenteId
        )
        .input(
            "tipo_evaluacion",
            evaluacion.tipo
        )
        .input(
            "calificacion",
            evaluacion.calificacion
        )
        .input(
            "observacion",
            evaluacion.observacion
        )
        .query(`
    INSERT INTO calificaciones
    (
        alumno_id,
        materia_id,
        docente_id,
        tipo_evaluacion,
        calificacion,
        observacion
    )
    VALUES
    (
        @alumno_id,
        @materia_id,
        @docente_id,
        @tipo_evaluacion,
        @calificacion,
        @observacion
    )
`);

    return {
        mensaje: "Calificación registrada"
    };
}

export async function obtenerHistorial() {

    const connection =
        await getConnection();

    const result =
        await connection
            .request()
            .query(`
                SELECT
    c.id,
    a.nombre AS alumno,
    m.nombre AS materia,
    c.tipo_evaluacion,
    c.calificacion,
    c.observacion,
    c.fecha_registro
                FROM calificaciones c
                INNER JOIN alumnos a
                    ON c.alumno_id = a.id
                INNER JOIN materias m
                    ON c.materia_id = m.id
                ORDER BY c.fecha_registro DESC
            `);

    return result.recordset;
}

export async function obtenerHistorialPorAlumno(
    alumnoId
) {

    const connection =
        await getConnection();

    const alumnoResult =
        await connection
            .request()
            .input(
                "alumnoId",
                alumnoId
            )
            .query(`
                SELECT
                    id,
                    matricula,
                    nombre,
                    carrera,
                    semestre,
                    grupo,
                    estatus
                FROM alumnos
                WHERE id = @alumnoId
            `);

    const historialResult =
        await connection
            .request()
            .input(
                "alumnoId",
                alumnoId
            )
            .query(`
                SELECT
                    c.id,
                    m.nombre AS materia,
                    c.tipo_evaluacion,
                    c.calificacion,
                    c.observacion,
                    c.fecha_registro
                FROM calificaciones c
                INNER JOIN materias m
                    ON c.materia_id = m.id
                WHERE c.alumno_id = @alumnoId
                ORDER BY c.fecha_registro DESC
            `);

    return {

        alumno:
            alumnoResult.recordset[0],

        historial:
            historialResult.recordset

    };

}