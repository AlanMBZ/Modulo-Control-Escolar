import Evaluacion from "./Evaluacion.js";

export default class ExtraordinarioFactory {

    static crear(calificacion) {

        if (
            calificacion < 0 ||
            calificacion > 80
        ) {

            throw new Error(
                "La calificación extraordinaria no puede superar 80"
            );

        }

        return new Evaluacion(
            "EXTRAORDINARIO",
            calificacion,
            "Evaluación de recuperación"
        );

    }

}