import axios from "axios";

const API_URL =
    "http://localhost:3000/api/alumnos";

export async function obtenerAlumnos() {

    const response =
        await axios.get(API_URL);

    return response.data;
}