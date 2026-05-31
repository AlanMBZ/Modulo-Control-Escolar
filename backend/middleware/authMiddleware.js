import jwt from "jsonwebtoken";

const SECRET_KEY =
    "xook_secret_key_2026";

export function verificarToken(
    req,
    res,
    next
) {

    const authHeader =
        req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({
            error: "Token requerido"
        });

    }

    const token =
        authHeader.split(" ")[1];

    try {

        const decoded =
            jwt.verify(
                token,
                SECRET_KEY
            );

        req.usuario =
            decoded;

        next();

    } catch {

        return res.status(401).json({
            error: "Token inválido"
        });

    }

}