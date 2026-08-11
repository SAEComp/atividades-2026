import type { Response, Request } from "express";
import {concluidoService} from '../services/concluidoService'

export function concluido(req: Request, res: Response){
    const id= Number(req.params.id) //trafega na url, /get/id:

    const tarefaConcluida=concluidoService(id)

    if(tarefaConcluida===true){
        return res.status(200).json(tarefaConcluida)
    }
    else{
        return res.status(404)
    }
}

//api->controller ( recebendo api e mandando http ) ->services (funcao e logica)-> repositorio (operacoes na db)-> db
//interface -> tipagem de dados para o programador ( nao ha verificacao na api )