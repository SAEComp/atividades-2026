import {dados} from '../interfaces/dados'
import {tarefas} from '../database/teste'

export function criarTarefaService(dados:dados){
    const add=tarefas.push(dados)
    if(add){
        return 1;
    }
    else{
        return 0;
    }
}