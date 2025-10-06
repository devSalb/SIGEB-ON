import { findAllCursosService, findCursoByIdAndUpdateService, findCursoByIdCoordenadorServce, findCursoByIdService } from "../services/curso.service.js"
import { findDefincoesAndUpdateService, findDefinicoesService } from "../services/definicao.service.js"
import { findAllFuncionariosService, findFuncionarioByIdAndUpdateService, findFuncionariosByIdService } from "../services/funcionario.service.js"
import { findAllTurmasServiceAtCargo, findTurmaByIdAndUpdService, findTurmaByIdPresidente, findTurmaByIdService } from "../services/turma.service.js"
import { findAllUsers, findUserBIdAndUpdate, findUserByIdService } from "../services/user.service.js"

export const definicoes = async (req, res) => {
    try {
        const userActual = req.user
        let dev = false
        //return res.send({userActual})
        const funcionarios = await findAllFuncionariosService()
        const users = await findAllUsers()
        let funcionariosComCargo = []

        if(userActual.dev == true){dev = true}
        
        funcionarios.forEach(funcionario => {
            if(funcionario.cargo){funcionariosComCargo.push(funcionario)}
        });
        res.render('admin/definicoes/definicoes', { funcionarios, funcionariosComCargo, users, dev })
    } catch (error) {
        res.status(500).send({ mesage: error.mesage })
    }
}

export const atribuirCargo = async (req, res) => {
    try {
        const { funcionario, cargo } = req.body

        if (!funcionario || cargo == "" || cargo == undefined || funcionario == "") {
            req.flash('error_msg', 'Algo deu errado! Seleciona o funcionário e o cargo devidamente')
            return res.redirect('/definicoes')
        }
        const idFuncionario = funcionario
        const funcionarioPro = await findFuncionariosByIdService(idFuncionario)
        const cursos = await findAllCursosService()
        const turmas = await findAllTurmasServiceAtCargo()
        let chefSecc = ''
        let coordCurso = ''
        let coordDisciplina = ''
        let coordTurma = ''
        let coordTurno = ''
        let juriPresidente = ''
        if (cargo == "Chefe de Secção") { chefSecc = "chefSecc" }
        if (cargo == "Coordenador de Curso") { coordCurso = "chefSecc" }
        if (cargo == "Coordenador de Disciplina") { coordDisciplina = "chefSecc" }
        if (cargo == "Coordenador de Turma") { coordTurma = "chefSecc" }
        if (cargo == "Coordenador de Turno") { coordTurno = "chefSecc" }
        if (cargo == "Júri Presidente") { juriPresidente = "chefSecc" }
        //return res.send({funcionarioPro, cargo})
        res.render('admin/definicoes/atribuirCargo', { funcionarioPro, cargo, chefSecc, coordCurso, coordDisciplina, coordTurma, coordTurno, juriPresidente, cursos, turmas })
    } catch (error) {
        res.status(500).send({ mesage: error.mesage })
    }
}

export const removerCargo = async (req, res) => {
    try {
        const { funcionario } = req.body

        if (!funcionario || funcionario == "") {
            req.flash('error_msg', 'Algo deu errado! Seleciona o funcionário e o cargo devidamente')
            return res.redirect('/definicoes')
        }
        const idFuncionario = funcionario
        const funcionarioPro = await findFuncionariosByIdService(idFuncionario)
        if (funcionarioPro.cargo == '' || funcionarioPro.cargo == undefined) {
            req.flash('error_msg', 'Erro! O funcionário que selecionou não possui cargo de Direção')
            return res.redirect('/definicoes')
        }
        const cargoProf = funcionarioPro.cargo
        const cursos = await findAllCursosService()
        const turma = await findTurmaByIdPresidente(idFuncionario)
        const curso = await findCursoByIdCoordenadorServce(idFuncionario)
        //return res.send({curso})
        let chefSecc = ''
        let coordCurso = ''
        let coordDisciplina = ''
        let coordTurma = ''
        let coordTurno = ''
        let juriPresidente = ''

        if (funcionarioPro.cargo == "Chefe de Secção") { chefSecc = "chefSecc" }
        if (funcionarioPro.cargo == "Coordenador de Curso") { coordCurso = "chefSecc" }
        if (funcionarioPro.cargo == "Coordenador de Disciplina") { coordDisciplina = "chefSecc" }
        if (funcionarioPro.cargo == "Coordenador de Turma") { coordTurma = "chefSecc" }
        if (funcionarioPro.cargo == "Coordenador de Turno") { coordTurno = "chefSecc" }
        if (funcionarioPro.cargo == "Júri Presidente") { juriPresidente = "chefSecc" }
        //return res.send({funcionarioPro, cargo})
        res.render('admin/definicoes/removerCargo', { funcionarioPro, chefSecc, coordCurso, coordDisciplina, coordTurma, coordTurno, juriPresidente, cursos, turma, curso })
    } catch (error) {
        res.status(500).send({ mesage: error.mesage })
    }
}

export const salvarCargo = async (req, res) => {
    try {
        const { especifico, cargo, idFuncionario } = req.body
        if (cargo == 'Júri Presidente') {
            const idTurma = especifico
            let turma = await findTurmaByIdService(idTurma)
            let funcionario = await findFuncionariosByIdService(idFuncionario)
            let msdDeErro = ""
            if (!(funcionario.cargo == null || funcionario.cargo == "")) {
                msdDeErro = "Está atribuir cargo a um funcionário que já possui um! Remove o anterior antes de atribuir outro."
            }
            if (!(turma.juriPresidente == null)) {
                msdDeErro += "Esta turma já possui um Júri presidente"
            }
            if (!(msdDeErro == "")) {
                return res.render("msgerror", { msdDeErro })

            } else {
                funcionario.cargo = cargo
                turma.juriPresidente = idFuncionario
                await findFuncionarioByIdAndUpdateService(idFuncionario, funcionario)
                await findTurmaByIdAndUpdService(idTurma, turma)

                req.flash("success_msg", "Cargo de " + cargo + " atribuido ao funcionário " + funcionario.nome + " com sucesso!")
                res.redirect("/definicoes")
            }
        } 
        //return res.send({especifico, cargo, idFuncionario})
        if (cargo == 'Coordenador de Curso') {
            const idCurso = especifico
            let curso = await findCursoByIdService(idCurso)
            let funcionario = await findFuncionariosByIdService(idFuncionario)
            let msdDeErro = ""
            if (!(funcionario.cargo == null || funcionario.cargo == "")) {
                msdDeErro = "Está atribuir cargo a um funcionário que já possui um! Remove o anterior antes de atribuir outro."
            }
            if (!(curso.coordenador == null)) {
                msdDeErro += "Este curso já possui um Coordenador"
            }
            if (!(msdDeErro == "")) {
                return res.render("msgerror", { msdDeErro })

            } else {
                funcionario.cargo = cargo
                curso.coordenador = idFuncionario
                await findFuncionarioByIdAndUpdateService(idFuncionario, funcionario)
                await findCursoByIdAndUpdateService(idCurso, curso)

                req.flash("success_msg", "Cargo de " + cargo + " atribuido ao funcionário " + funcionario.nome + " com sucesso!")
                res.redirect("/definicoes")
            }
        }else {
            req.flash("error_msg", "Lamentamos! No momento, ainda não é possível atribuir o cargo selecionado. Tente mais tarde!")
            res.redirect("/definicoes")
        }
    } catch (error) {
        return res.status(500).send({ mesage: error.mesage })

    }
}

export const salvarRemCargo = async (req, res) => {
    try {
        const { idFuncionario } = req.body

        let funcionario = await findFuncionariosByIdService(idFuncionario)
        const cargo = funcionario.cargo
        if (cargo == 'Júri Presidente') {
            let turma = await findTurmaByIdPresidente(idFuncionario)
            funcionario.cargo = ''
            turma.juriPresidente = null
            //return res.send({turma, funcionario})

            await findTurmaByIdAndUpdService(turma._id, turma)
            await findFuncionarioByIdAndUpdateService(idFuncionario, funcionario)

            req.flash("error_msg", "Cargo de " + cargo + " removido ao funcionário " + funcionario.nome + " com exito!")
            res.redirect("/definicoes")

        }
        if (cargo == 'Coordenador de Curso') {
            let curso = await findCursoByIdCoordenadorServce(funcionario._id)
            //return res.send({funcionario})
            funcionario.cargo = ''
            curso.coordenador = null

            await findCursoByIdAndUpdateService(curso._id, curso)
            await findFuncionarioByIdAndUpdateService(idFuncionario, funcionario)

            req.flash("error_msg", "Cargo de " + cargo + " removido ao funcionário " + funcionario.nome + " com exito!")
            res.redirect("/definicoes")

        }



    } catch (error) {
        return res.status(500).send({ mesage: error.mesage })

    }
}

export const autorizacoes = async (req, res) => {
    try {
        const cursos = await findAllCursosService()
        //return res.send({cursos})
        const definicoes = await findDefinicoesService()
        return res.render("admin/definicoes/autorizacoes", {definicoes, cursos})
    } catch (error) {
        return res.status(500).send({mesage: mesage.error})
    }
}

export const autorizar = async (req, res) => {
    try {
        const {autorizacao} = req.body
        const msActivar = "Autorização concebida com sucesso!"
        const msDesactivar = "Autorização Desactivada com sucesso!"
        let msActivo = false
        let definicoes = await findDefinicoesService()
        if(autorizacao == "Matrículas"){
            if(definicoes.abrirReconfirmacao){definicoes.abrirReconfirmacao = false}else{definicoes.abrirReconfirmacao = true; msActivo=true}
            await findDefincoesAndUpdateService(definicoes._id, definicoes)
            if(msActivo){req.flash("success_msg", ""+msActivar)}else{req.flash("error_msg", ""+msDesactivar)}
            
            return res.redirect("/definicoes/autorizacoes")
        }

        if(autorizacao == "Admissão de Candidato"){
            const {vagaRegular, vagaAdulto} = req.body
            definicoes.vagasCEJRegular = parseInt(vagaRegular[0])
            definicoes.vagasCHRegular = parseInt(vagaRegular[1])
            definicoes.vagasCFBRegular = parseInt(vagaRegular[2])

            definicoes.vagasCEJAdultos = parseInt(vagaAdulto[0])
            definicoes.vagasCHAdultos = parseInt(vagaAdulto[1])
            definicoes.vagasCFBAdultos = parseInt(vagaAdulto[2])

            if(definicoes.autorizarAdmissaoCandidato){definicoes.autorizarAdmissaoCandidato = false}else{definicoes.autorizarAdmissaoCandidato = true; msActivo=true}
            await findDefincoesAndUpdateService(definicoes._id, definicoes)
            if(msActivo){req.flash("success_msg", ""+msActivar)}else{req.flash("error_msg", ""+msDesactivar)}
            
            return res.redirect("/definicoes/autorizacoes")
        }

        return res.render("admin/definicoes/autorizacoes")
    } catch (error) {
        return res.status(500).send({mesage: mesage.error})
    }
}

export const nivelPrivilegio = async (req, res) => {
    try {
        const {nivel, idUsuario} = req.body
        
        if(nivel == ""){return res.send("Seleciona o Nível de Privilégio!")}
        let usuario = await findUserByIdService(idUsuario)
        usuario.privilegio = parseInt(nivel)
        await findUserBIdAndUpdate(idUsuario, usuario)
    
        req.flash("success_msg","Nível de Privilégio do sistema atribuido ao usuário "+ usuario.username +" com Sucesso!")
        res.redirect("/definicoes")

    } catch (error) {
        return res.status(500).send({mesage: mesage.error})
    }
}

export const pagamento = async (req, res) => {
    try {
        const {mes, anoLimite} = req.body
        const mesInt = parseInt(mes)
        
        let definicao = await findDefinicoesService()
        definicao.mesLimite = mesInt
        definicao.anoLimite = anoLimite
        definicao.fimDoPrazo = false
        await findDefincoesAndUpdateService(definicao._id, definicao)
        
        req.flash("success_msg","Pagamento realizado com sucesso! ")
        res.redirect("/definicoes")

    } catch (error) {
        return res.status(500).send({mesage: mesage.error})
    }
}