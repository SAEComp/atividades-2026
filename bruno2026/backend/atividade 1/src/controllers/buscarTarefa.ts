import type { Request, Response } from 'express'
import {buscarTarefaService} from '../services/buscarTarefaService'

//Controller verifica o que entra e como sai da api
export function buscarTarefa(_req: Request, res: Response){
    const tarefa = buscarTarefaService();
    if(tarefa){
        return res.status(200).json(tarefa);
    }
    else{
        return res.status(404);
    }
}