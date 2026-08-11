import type { Request, Response } from 'express'
import { criarTarefaService } from '../services/criarTarefaService'
import {dados} from '../interfaces/dados'

export function criarTarefa(req: Request, res: Response){
    const tarefaCriada=criarTarefaService(req.body);
    if(tarefaCriada){
        return res.status(201).json(tarefaCriada)
    }
    else{
        return res.status(404)
    }
}