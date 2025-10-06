import { Router } from "express";
import { actualizarDados, aplicarFalta, config, justificarFaltaDoAluno, lancarNota, lancarNotaRep, lancarNotaRepSalve, listaAlunos, miniPauta, miniPautas, minipautasCadPAdmin, professor, saveActualizarDadosProf, solicitacoesProf, turmasDoProf } from "../controlles/professor.controll.js";
import { selelectTrimestAndNotaDe } from "../middlewares/professor.middlewere.js";
import { eAdmin, veryLogin } from "../../helpers/eAdmin.js";
const router = Router()

router.get('/solicitacoesProf', veryLogin, solicitacoesProf)
router.get('/:id', veryLogin, professor)
router.get('/turmas/:id', veryLogin, turmasDoProf)
router.get('/listaAlunos/:id', veryLogin, listaAlunos)
router.get('/minipautas/:id', veryLogin, miniPautas)
router.get('/minipautasCadPAdmin/:id', veryLogin, eAdmin, minipautasCadPAdmin)
router.get('/minipauta/:id', veryLogin, miniPauta)
router.get('/config', veryLogin, config)
router.post('/lancarNota', veryLogin, selelectTrimestAndNotaDe, lancarNota)
router.post('/lancarNotaRep', veryLogin, selelectTrimestAndNotaDe, lancarNotaRep)
router.post('/lancarNotaRepSalve', veryLogin, selelectTrimestAndNotaDe, lancarNotaRepSalve)
router.post('/aplicarFalta', veryLogin, aplicarFalta)
router.post('/justificarFaltaDoAluno', veryLogin, justificarFaltaDoAluno)
router.post('/actualizarDados', veryLogin, actualizarDados)
router.post('/saveActualizarDadosProf', veryLogin, saveActualizarDadosProf)

export default router