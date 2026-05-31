import { useEffect, useState } from "react";

import {
    registrarCalificacion
} from "../services/calificacionService";

import {
    obtenerAlumnos
} from "../services/alumnoService";

import {
    obtenerMaterias
} from "../services/materiaService";

import "../styles/form.css";

export default function CapturaCalificacion() {

    const [alumnos, setAlumnos] = useState([]);

    const [materias, setMaterias] = useState([]);

    const [form, setForm] = useState({
        alumnoId: "",
        materiaId: "",
        docenteId: 1,
        tipo: "ORDINARIO",
        calificacion: ""
    });

    useEffect(() => {

        cargarDatos();

    }, []);

    async function cargarDatos() {

        try {

            const listaAlumnos =
                await obtenerAlumnos();

            const listaMaterias =
                await obtenerMaterias();

            setAlumnos(listaAlumnos);

            setMaterias(listaMaterias);

        } catch (error) {

            console.error(error);

        }

    }

    async function guardar(e) {

        e.preventDefault();

        try {

            await registrarCalificacion(form);

            alert(
                "Calificación registrada"
            );

        } catch (error) {

            console.error(error);

        }

    }

    return (

        <div className="page-card">

            <h1 className="page-title">
                Captura de Calificaciones
            </h1>

            <form
                onSubmit={guardar}
                className="form-container"
            >

                <div className="form-group">

                    <label>
                        Alumno
                    </label>

                    <select
                        className="form-control"
                        value={form.alumnoId}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                alumnoId:
                                    Number(
                                        e.target.value
                                    )
                            })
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
                </div>

                <br />
                <br />

                <div className="form-group">

                    <label>
                        Materia
                    </label>

                    <br />

                    <select
                        className="form-control"
                        value={form.materiaId}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                materiaId:
                                    Number(
                                        e.target.value
                                    )
                            })
                        }
                    >

                        <option value="">
                            Seleccione una materia
                        </option>

                        {materias.map(materia => (

                            <option
                                key={materia.id}
                                value={materia.id}
                            >
                                {materia.nombre}
                            </option>

                        ))}

                    </select>
                </div>

                <br />
                <br />

                <div className="form-group">
                    <label>
                        Tipo de evaluación
                    </label>

                    <br />



                    <select
                        className="form-control"
                        value={form.tipo}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                tipo:
                                    e.target.value
                            })
                        }
                    >

                        <option>
                            ORDINARIO
                        </option>

                        <option>
                            EXTRAORDINARIO
                        </option>

                        <option>
                            ESPECIAL
                        </option>

                    </select>
                </div>
                <br />
                <br />
                <div className="form-group">
                    <label>
                        Calificación
                    </label>

                    <br />


                    <input
                        type="number"
                        placeholder="Calificación"
                        className="form-control"
                        onChange={(e) =>
                            setForm({
                                ...form,
                                calificacion:
                                    Number(
                                        e.target.value
                                    )
                            })
                        }
                    />

                    <br />
                    <br />
                </div>
                <button
                    type="submit"
                    className="btn-primary"
                >
                    Guardar Calificación
                </button>
            </form>

        </div>

    );

}