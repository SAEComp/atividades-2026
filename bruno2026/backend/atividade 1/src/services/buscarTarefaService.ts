import { tarefas } from '../database/teste'

export function buscarTarefaService(){
    if (tarefas.length>0){
        return tarefas;
    }
    else{
        return ('Nenhuma tarefa foi criada ainda.')
    }
}