import jwt from "jsonwebtoken";
import { getConnection } from "../database/connection.js";

const SECRET_KEY =
    "xook_secret_key_2026";

export async function login(
    correo,
    password
) {

    const connection =
        await getConnection();

    const result =
        await connection
            .request()
            .input(
                "correo",
                correo
            )
            .query(`
                SELECT
                    id,
                    nombre,
                    correo,
                    password_hash,
                    rol
                FROM usuarios
                WHERE correo = @correo
            `);

    const usuario =
        result.recordset[0];

    if (!usuario) {

        throw new Error(
            "Usuario no encontrado"
        );

    }

    if (
        password !==
        usuario.password_hash
    ) {

        throw new Error(
            "Contraseña incorrecta"
        );

    }

    const token =
        jwt.sign(
            {
                id: usuario.id,
                nombre: usuario.nombre,
                rol: usuario.rol
            },
            SECRET_KEY,
            {
                expiresIn: "8h"
            }
        );

    return {

        token,

        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol
        }

    };

}