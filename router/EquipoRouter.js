import {getAllEquipos, getEquipoById, createEquipo} from "../controller/EquipoController.js";
import { Router } from "express";

const router = Router();

router.get("/equipos", getAllEquipos);
router.get("/equipos/:id", getEquipoById);
router.post("/equipo", createEquipo);

export default router;