import { getConnection } from "../database/connection.js";

export async function obtenerMaterias() {

    const connection =
        await getConnection();

    const result =
        await connection
            .request()
            .query(`
                SELECT
                    id,
                    nombre,
                    creditos
                FROM materias
                ORDER BY nombre
            `);

    return result.recordset;
}