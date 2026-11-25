<template>
  <div>
    <p>Nome: {{ nome }}</p>
    <p>Curso: {{ curso }}</p>
    <p>Ano: {{ ano }}</p>

    <!-- Chamamos o método ao clicar no botão -->
    <button @click="avancarAno">Avançar de Ano</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nome: "Ana",
      curso: "Tecnologias e Desenvolvimento Web",
      ano: 1
    };
  },
  methods: {
    avancarAno() {
      // Usamos 'this' para aceder a qualquer variável do data()
      this.ano++;
    }
  }
};
</script>