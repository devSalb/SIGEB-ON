import { Router } from "express";
import { gerarListaAlunos, gerarListaDePresenca, listaAprovados, listaCandidatosCursos, listaReprovados, pautaFinal, pautaFinalDoConselho, pautaTrimestral, pautaTrimestral2, pautaTrimestralII, pautaTrimestralIII, relFDiario } from "../controlles/relatorios.controll.js";
import { eAdmin, veryLogin } from "../../helpers/eAdmin.js";
const router = Router()

router.get('/pautaTrimestral/:id', veryLogin, eAdmin, pautaTrimestral)
router.get('/pautaTrimestral2/:id', veryLogin, eAdmin, pautaTrimestral2)
router.get('/pautaFinal/:id', veryLogin, eAdmin, pautaFinal)
router.get('/pautaFinalDoConselho/:id', veryLogin, eAdmin, pautaFinalDoConselho)
router.get('/relFDiario', veryLogin, eAdmin, relFDiario)
router.get('/gerarListaAlunos/:id', veryLogin, eAdmin, gerarListaAlunos)
router.get('/gerarListaDePresenca/:id', veryLogin, eAdmin, gerarListaDePresenca)
router.get('/listaAprovados/:id', veryLogin, eAdmin, listaAprovados)
router.get('/listaReprovados/:id', veryLogin, eAdmin, listaReprovados)
router.get('/listaCandidatosCursos/:id', veryLogin, eAdmin, listaCandidatosCursos)

//router.get('/pautaTrimestralII/:id', veryLogin, eAdmin, pautaTrimestralII)
//router.get('/pautaTrimestralIII/:id', veryLogin, eAdmin, pautaTrimestralIII)



export default router