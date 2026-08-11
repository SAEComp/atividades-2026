import express from 'express'
//importar funções necessárias nas rotas
import { buscarTarefa } from '../controllers/buscarTarefa'
import { concluido } from '../controllers/concluido'
import { criarTarefa } from '../controllers/criarTarefa'
import { filtrar } from '../controllers/filtrar'

const openRouter=express.Router()

openRouter.get('/tarefas',buscarTarefa)
openRouter.post('/tarefas',criarTarefa)
openRouter.patch('/tarefas/id:',concluido)
openRouter.get('/tarefas/status',filtrar)

export default openRouter
