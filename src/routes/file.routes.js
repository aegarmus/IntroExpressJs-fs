import { Router } from "express";
import { crearArchivoTextoController, obtenerArchivoTextoController } from "../controllers/file.controller.js";


const router = Router()

router.post('/texto', crearArchivoTextoController)
router.get('/texto', obtenerArchivoTextoController)

export default router