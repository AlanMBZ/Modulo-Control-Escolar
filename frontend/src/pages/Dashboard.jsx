import { useEffect, useState } from "react";

import {
    obtenerHistorial
} from "../services/calificacionService";

import "../styles/dashboard.css";

export default function Dashboard() {

    const [totalRegistros, setTotalRegistros] =
        useState(0);

    const [promedio, setPromedio] =
        useState(0);

    const [ultimaCalificacion, setUltimaCalificacion] =
        useState(0);

    useEffect(() => {

        cargarDashboard();

    }, []);

    async function cargarDashboard() {

        try {

            const historial =
                await obtenerHistorial();

            setTotalRegistros(
                historial.length
            );

            if (historial.length > 0) {

                const suma =
                    historial.reduce(
                        (acumulado, item) =>
                            acumulado +
                            item.calificacion,
                        0
                    );

                setPromedio(
                    (
                        suma /
                        historial.length
                    ).toFixed(1)
                );

                setUltimaCalificacion(
                    historial[0].calificacion
                );

            }

        } catch (error) {

            console.error(error);

        }

    }

    return (

        <div>

            <div className="page-card">

                <h1 className="page-title">
                    Dashboard
                </h1>

                <p>
                    Bienvenido al sistema de control escolar.
                </p>

            </div>

            <br />

            <div className="stats-grid">

                <div className="stat-card">

                    <div className="stat-title">
                        Total de Registros
                    </div>

                    <div className="stat-value">
                        {totalRegistros}
                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-title">
                        Promedio General
                    </div>

                    <div className="stat-value">
                        {promedio}
                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-title">
                        Última Calificación
                    </div>

                    <div className="stat-value">
                        {ultimaCalificacion}
                    </div>

                </div>

            </div>

        </div>

    );

}