import express from "express";
import cors from "cors";
import { getConnection } from "./database/connection.js";

import calificacionRoutes
from "./routes/calificacionRoutes.js";

import alumnoRoutes
from "./routes/alumnoRoutes.js";

import materiaRoutes
from "./routes/materiaRoutes.js";

import authRoutes
from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/api/calificaciones",
    calificacionRoutes
);


app.use(
    "/api/alumnos",
    alumnoRoutes
);

app.use(
    "/api/materias",
    materiaRoutes
);

app.use(
    "/api/auth",
    authRoutes
);



// PRUEBA DE SERVIDOR ESCUCHANDO EN EL PUERTO 3000
app.get("/", (req, res) => {
    res.json({
        message: "API Control Escolar funcionando"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});


// PRUEBA DE CONEXIÓN A LA BASE DE DATOS
app.get("/test-db", async (req, res) => {

    const connection = await getConnection();

    const result = await connection
        .request()
        .query("SELECT GETDATE() fecha");

    res.json(result.recordset);
});