import { Router } from "express";
import { atribuirCargo, autorizacoes, autorizar, definicoes, nivelPrivilegio, pagamento, removerCargo, salvarCargo, salvarRemCargo } from "../controlles/definicao.controll.js";
import { eAdmin, veryLogin } from "../../helpers/eAdmin.js";
const router = Router()

router.get('/', veryLogin, eAdmin, definicoes)
router.post('/atribuirCargo', veryLogin, eAdmin, atribuirCargo)
router.post('/salvarCargo', veryLogin, eAdmin, salvarCargo)
router.post('/removerCargo', veryLogin, eAdmin, removerCargo)
router.post('/salvarRemCargo', veryLogin, eAdmin, salvarRemCargo)
router.get('/autorizacoes', veryLogin, eAdmin, autorizacoes)
router.post('/autorizar', veryLogin, eAdmin, autorizar)
router.post('/nivelPrivilegio', veryLogin, eAdmin, nivelPrivilegio)
router.post('/pagamento', veryLogin, eAdmin, pagamento)


export default router