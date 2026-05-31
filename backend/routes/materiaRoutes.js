//materiaRoutes.js
import express from "express";

import {
    listarMaterias
} from "../controllers/materiaController.js";

const router = express.Router();

router.get(
    "/",
    listarMaterias
);

export default router;