import { useEffect, useState } from "react";

import {
    obtenerHistorialAlumno
} from "../services/calificacionService";

import {
    obtenerAlumnos
} from "../services/alumnoService";

import "../styles/historial.css";
import logoTesco from "../assets/logo-tesco.png";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Historial() {

    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuario"
            )
        );

    const [datos, setDatos] =
        useState([]);

    const [alumnos, setAlumnos] =
        useState([]);

    const [alumnoSeleccionado,
        setAlumnoSeleccionado] =
        useState("");

    const [infoAlumno,
        setInfoAlumno] =
        useState(null);

    useEffect(() => {

        async function cargarAlumnos() {

            try {

                const resultado =
                    await obtenerAlumnos();

                setAlumnos(
                    resultado
                );

            } catch (error) {

                console.error(
                    error
                );

            }

        }
        if (
            usuario?.rol === "DOCENTE"
        ) {

            cargarAlumnos();

        }

        if (
            usuario?.rol === "ALUMNO"
        ) {

            cargarHistorialAlumno();

        }

    }, []);



    async function cargarHistorialAlumno() {

        try {

            const resultado =
                await obtenerHistorialAlumno(
                    usuario.alumnoId
                );

            setInfoAlumno(
                resultado.alumno
            );

            setDatos(
                resultado.historial
            );

        } catch (error) {

            console.error(error);

        }

    }

    async function consultarAlumno() {

        try {

            const resultado =
                await obtenerHistorialAlumno(
                    alumnoSeleccionado
                );

            setInfoAlumno(
                resultado.alumno
            );

            setDatos(
                resultado.historial
            );

        } catch (error) {

            console.error(error);

        }

    }
    function cargarImagen(src) {

        return new Promise((resolve, reject) => {

            const img = new Image();

            img.onload = () => resolve(img);

            img.onerror = reject;

            img.src = src;

        });

    }

    async function generarPDF() {

        if (!infoAlumno) {

            alert(
                "Seleccione un alumno primero"
            );

            return;

        }

        const doc =
            new jsPDF();

        const logo =
            await cargarImagen(
                logoTesco
            );

        doc.addImage(
            logo,
            "PNG",
            165,
            8,
            35,
            20
        );

        doc.setFontSize(16);

        doc.text(
            "Tecnologico de Estudios Superiores",
            14,
            15
        );

        doc.setFontSize(12);

        doc.text(
            "Sistema de Control Escolar",
            14,
            22
        );

        doc.setLineWidth(
            0.5
        );

        doc.line(
            14,
            28,
            195,
            28
        );

        doc.setFontSize(14);

        doc.text(
            "HISTORIAL ACADEMICO",
            14,
            38
        );

        doc.setFontSize(11);

        doc.text(
            `Matricula: ${infoAlumno.matricula}`,
            14,
            50
        );

        doc.text(
            `Nombre: ${infoAlumno.nombre}`,
            14,
            58
        );

        doc.text(
            `Carrera: ${infoAlumno.carrera}`,
            14,
            66
        );

        doc.text(
            `Semestre: ${infoAlumno.semestre}`,
            14,
            74
        );

        doc.text(
            `Grupo: ${infoAlumno.grupo}`,
            14,
            82
        );

        doc.text(
            `Estatus: ${infoAlumno.estatus}`,
            14,
            90
        );

        const promedio =
            datos.length > 0
                ? (
                    datos.reduce(
                        (
                            total,
                            item
                        ) =>
                            total +
                            item.calificacion,
                        0
                    ) / datos.length
                ).toFixed(2)
                : 0;

        autoTable(
            doc,
            {
                startY: 100,

                head: [[
                    "Materia",
                    "Tipo",
                    "Calificacion",
                    "Observacion"
                ]],

                body:
                    datos.map(
                        item => [
                            item.materia,
                            item.tipo_evaluacion,
                            item.calificacion,
                            item.observacion || "-"
                        ]
                    )
            }
        );

        doc.text(
            `Promedio General: ${promedio}`,

            14,
            doc.lastAutoTable.finalY + 15
        );
        const fechaActual =
            new Date().toLocaleDateString(
                "es-MX"
            );

        doc.text(
            `Fecha de emision: ${fechaActual}`,
            14,
            doc.lastAutoTable.finalY + 25
        );

        doc.save(
            `Historial_${infoAlumno.matricula}.pdf`
        );

    }


    return (

        <div className="page-card">

            <h1 className="page-title">
                Historial Académico
            </h1>
            {
                usuario?.rol === "ALUMNO" && (

                    <button
                        className="btn-success"
                        onClick={generarPDF}
                        style={{
                            marginBottom: "20px"
                        }}
                    >
                        Generar PDF
                    </button>

                )
            }
            {
                usuario?.rol === "DOCENTE" && (

                    <div className="filtro-card">

                        <h3 className="filtro-title">
                            Consulta de Historial
                        </h3>

                        <div className="filtro-container">

                            <select
                                className="alumno-select"
                                value={alumnoSeleccionado}
                                onChange={(e) =>
                                    setAlumnoSeleccionado(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    Seleccione un alumno
                                </option>

                                {alumnos.map(alumno => (

                                    <option
                                        key={alumno.id}
                                        value={alumno.id}
                                    >
                                        {alumno.nombre}
                                    </option>

                                ))}

                            </select>

                            <button
                                className="btn-primary"
                                onClick={consultarAlumno}
                            >
                                Consultar
                            </button>

                            <button
                                className="btn-success"
                                onClick={generarPDF}
                            >
                                Generar PDF
                            </button>

                        </div>

                    </div>

                )
            }
            {
                infoAlumno && (

                    <div className="alumno-info">

                        <h3>
                            Información del Alumno
                        </h3>

                        <div className="alumno-grid">

                            <div className="info-item">
                                <strong>Matrícula:</strong>
                                {" "}
                                {infoAlumno.matricula}
                            </div>

                            <div className="info-item">
                                <strong>Nombre:</strong>
                                {" "}
                                {infoAlumno.nombre}
                            </div>

                            <div className="info-item">
                                <strong>Carrera:</strong>
                                {" "}
                                {infoAlumno.carrera}
                            </div>

                            <div className="info-item">
                                <strong>Semestre:</strong>
                                {" "}
                                {infoAlumno.semestre}
                            </div>

                            <div className="info-item">
                                <strong>Grupo:</strong>
                                {" "}
                                {infoAlumno.grupo}
                            </div>

                            <div className="info-item">
                                <strong>Estatus:</strong>
                                {" "}
                                {infoAlumno.estatus}
                            </div>

                        </div>

                    </div>

                )
            }

            <div className="table-container">

                <table className="historial-table">

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Materia</th>

                            <th>Tipo</th>

                            <th>Calificación</th>

                            <th>Observación</th>

                            <th>Fecha</th>

                        </tr>

                    </thead>

                    <tbody>

                        {datos.map(item => (

                            <tr key={item.id}>

                                <td>
                                    {item.id}
                                </td>

                                <td>
                                    {item.materia}
                                </td>

                                <td>

                                    <span
                                        className={`badge ${item.tipo_evaluacion === "ORDINARIO"
                                            ? "badge-ordinario"
                                            : item.tipo_evaluacion === "EXTRAORDINARIO"
                                                ? "badge-extraordinario"
                                                : "badge-especial"
                                            }`}
                                    >

                                        {item.tipo_evaluacion}

                                    </span>

                                </td>

                                <td>
                                    {item.calificacion}
                                </td>

                                <td>
                                    {item.observacion || "-"}
                                </td>

                                <td>

                                    {
                                        new Date(
                                            item.fecha_registro
                                        ).toLocaleDateString(
                                            "es-MX"
                                        )
                                    }

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}