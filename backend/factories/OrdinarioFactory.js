import Evaluacion from "./Evaluacion.js";

export default class OrdinarioFactory {

    static crear(calificacion) {

        if (
            calificacion < 0 ||
            calificacion > 100
        ) {

            throw new Error(
                "La calificación debe estar entre 0 y 100"
            );

        }

        return new Evaluacion(
            "ORDINARIO",
            calificacion,
            "Evaluación ordinaria"
        );

    }

}