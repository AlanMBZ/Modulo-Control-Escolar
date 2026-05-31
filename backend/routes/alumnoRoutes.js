//alumnoRoutes.js

import express from "express";

import {
    listarAlumnos
} from "../controllers/alumnoController.js";

const router = express.Router();

router.get(
    "/",
    listarAlumnos
);

export default router;