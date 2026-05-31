import axios from "axios";

const API_URL =
    "http://localhost:3000/api/materias";

export async function obtenerMaterias() {

    const response =
        await axios.get(API_URL);

    return response.data;
}