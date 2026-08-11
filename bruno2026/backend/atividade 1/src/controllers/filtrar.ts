import { tarefas } from '../database/teste'
import { filtrarService } from '../services/filtrarService'
import type { Request, Response } from 'express'

export function filtrar(req: Request, res: Response){
    filtrarService(req.body.concluido)
    
}