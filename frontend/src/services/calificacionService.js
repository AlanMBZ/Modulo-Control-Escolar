import axios from "axios";

const API_URL =
    "http://localhost:3000/api/calificaciones";

function obtenerHeaders() {

    const token =
        localStorage.getItem(
            "token"
        );

    return {
        headers: {
            Authorization:
                `Bearer ${token}`
        }
    };

}

export async function obtenerHistorial() {

    const response =
        await axios.get(API_URL, obtenerHeaders());

    return response.data;
}
export async function registrarCalificacion(data) {

    const response =
        await axios.post(
            API_URL,
            data,
            obtenerHeaders()
        );

    return response.data;
}

export async function obtenerHistorialAlumno(
    alumnoId
) {

    const response =
        await axios.get(
            `${API_URL}/alumno/${alumnoId}`,
            obtenerHeaders()
        );

    return response.data;

}