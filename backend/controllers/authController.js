//backend/controllers/authController.js
import {
    login
} from "../services/authService.js";

export async function iniciarSesion(
    req,
    res
) {

    try {

        const {
            correo,
            password
        } = req.body;

        const resultado =
            await login(
                correo,
                password
            );

        res.json(
            resultado
        );

    } catch (error) {

        res.status(401).json({
            error:
                error.message
        });

    }

}