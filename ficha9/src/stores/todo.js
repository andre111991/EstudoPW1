import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {

  state: () => ({
    todos: [
      { id: 1, text: 'Limpar a casa', completed: false },
      { id: 2, text: 'Arrumar o escritorio', completed: false },
      { id: 3, text: 'Cozinhar o jantar', completed: false }
    ],
    nextId: 4
  }),

  getters: {

    tarefasConcluidas: (state) => {
      return state.todos.filter(todo => todo.completed)
    },
    
    tarefasPendentes: (state) => {
      return state.todos.filter(todo => !todo.completed)
    },

    NumeroTarefasConcluidas(){
      return this.tarefasConcluidas.length
    },

    NumeroTotalTarefas: (state) => {
      return state.todos.length
    }
  },

  actions:{

    AdicionarTarefa(text){
      if (text.trim()) {
        this.todos.push({
          id: this.nextId++,
          text: text.trim(),
          completed: false
        })
      }
    },
    RemoverTarefa(id){
      this.todos = this.todos.filter(todo => todo.id !==id)
    },

    TarefaCompletada(id){
      const tarefa =this.todos.find(todo => todo.id ===id)
      if (tarefa){
        tarefa.completed = !tarefa.completed
      }
    }



  }






})