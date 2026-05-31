import Evaluacion from "./Evaluacion.js";

export default class EspecialFactory {

    static crear(calificacion) {

        let observacion =
            "Requiere seguimiento académico";

        if (calificacion >= 70) {

            observacion =
                "Evaluación especial aprobada";

        }

        return new Evaluacion(
            "ESPECIAL",
            calificacion,
            observacion
        );

    }

}