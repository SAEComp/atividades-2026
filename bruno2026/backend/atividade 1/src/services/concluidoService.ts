import {tarefas} from '../database/teste'
import {dados} from '../interfaces/dados'

export function concluidoService(id: number){

    const tarefa=tarefas.find((tarefa)=>tarefa.id===id)

    if(!tarefa){
        throw new Error('Tarefa não existe.')
    }
    else{
            if(tarefa?.concluido===true){
            return true;
        }
        else{
            if(tarefa?.concluido===false){
                tarefa.concluido=true;
                return true;
            }
        }
    }
}