import { getConnection } from "../database/connection.js";

export async function obtenerAlumnos() {

    const connection =
        await getConnection();

    const result =
        await connection
            .request()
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
                ORDER BY nombre
            `);

    return result.recordset;
}