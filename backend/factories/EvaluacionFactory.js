import OrdinarioFactory
from "./OrdinarioFactory.js";

import ExtraordinarioFactory
from "./ExtraordinarioFactory.js";

import EspecialFactory
from "./EspecialFactory.js";

export default class EvaluacionFactory {

    static crearEvaluacion(
        tipo,
        calificacion
    ) {

        switch (tipo) {

            case "ORDINARIO":

                return OrdinarioFactory.crear(
                    calificacion
                );

            case "EXTRAORDINARIO":

                return ExtraordinarioFactory.crear(
                    calificacion
                );

            case "ESPECIAL":

                return EspecialFactory.crear(
                    calificacion
                );

            default:

                throw new Error(
                    "Tipo inválido"
                );

        }

    }

}