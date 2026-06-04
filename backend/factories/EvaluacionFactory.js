import OrdinarioFactory
from "./OrdinarioFactory.js";

import ExtraordinarioFactory
from "./ExtraordinarioFactory.js";

import EspecialFactory
from "./EspecialFactory.js";

export default class EvaluacionFactory {

    static factories = {

        ORDINARIO:
            OrdinarioFactory,

        EXTRAORDINARIO:
            ExtraordinarioFactory,

        ESPECIAL:
            EspecialFactory

    };

    static crearEvaluacion(
        tipo,
        calificacion
    ) {

        const factory =
            this.factories[tipo];

        if (!factory) {

            throw new Error(
                "Tipo inválido"
            );

        }

        return factory.crear(
            calificacion
        );

    }

}