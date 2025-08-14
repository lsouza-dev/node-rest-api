import { Router } from "express";
import { criarEditora,listarEditoras,atualizarEditora,excluirEditora } from "../controller/EditorasControllers.js";

const router = Router()

router.get('/',listarEditoras)
router.post('/',criarEditora)
router.put('/:id',atualizarEditora)
router.delete('/:id',excluirEditora)

export default router;