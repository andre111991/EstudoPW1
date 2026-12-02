<template>
  <div>

    <h2>Lista de Tarefas: {{ NumeroTotalTarefas }}</h2>

    <ul>
      <li v-for="todo in todos" :key="todo.id">
        {{ todo.text }} - {{ todo.completed ? "Concluido" : "Pendente" }}

        <button @click="TarefaCompletada(todo.id)">
          {{ todo.completed ? "Marcar como Pendente" : "Marcar como Concluído" }}
        </button>

        <button @click="RemoverTarefa(todo.id)">Remover</button>
      </li>
    </ul>

    <h3>Concluídas ({{ NumeroTarefasConcluidas }})</h3>
    <ul>
      <li v-for="todo in tarefasConcluidas" :key="todo.id">
      {{ todo.text }}
      </li>
    </ul>

    <h3>Pendentes ({{ tarefasPendentes.length }})</h3>
    <ul>
      <li v-for="todo in tarefasPendentes" :key="todo.id">
        {{ todo.text }}
      </li>
    </ul>

  </div>
</template>

<script>

  import { mapState, mapActions } from 'pinia'
  import { useTodoStore } from './stores/todo'

  export default {
    name: 'App',
    data() {
      return {
        newTodoTxt: ""
      }
    },
    computed: {
      ...mapState(useTodoStore, ['todos', 'tarefasConcluidas', 'tarefasPendentes', 'NumeroTarefasConcluidas', 'NumeroTotalTarefas'])
    },
    methods: {
      ...mapActions(useTodoStore, ["AdicionarTarefa","RemoverTarefa","TarefaCompletada"]),

    },
  }
</script>

<style lang="scss" scoped>

</style>