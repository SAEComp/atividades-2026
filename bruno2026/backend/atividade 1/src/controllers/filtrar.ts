import { tarefas } from '../database/teste'
import { filtrarService } from '../services/filtrarService'
import type { Request, Response } from 'express'

export function filtrar(_req: Request, res: Response){
    const filtro=filtrarService();
    if(filtro){
        res.status(200).json(filtro);
    }
    else{
        res.status(404);
    }
}