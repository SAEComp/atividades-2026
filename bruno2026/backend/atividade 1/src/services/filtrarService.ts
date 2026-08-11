import { tarefas } from '../database/teste'

export function filtrarService(){
    const tarefasFiltradas=[];

    for(const tarefa of tarefas){
        if(tarefa.concluido===true){
            tarefasFiltradas.push(tarefa);
        }
    }
    return tarefasFiltradas;
}