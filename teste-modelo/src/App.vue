<script>
  import { mapActions,mapState} from 'pinia';
  import {useChallengeStore} from "@/stores/challengeStore"

  export default {
    name: "App",

    computed: {
      ...mapState(useChallengeStore,["challenges","listarDesafios","desafiosDesbloqueados","numeroDesafiosDesbloqueados","numeroTotalPontos"]),
    },

    methods: {
      ...mapActions(useChallengeStore,["carregarDesafios"]),
    },

    mounted(){
        this.carregarDesafios()
      }


  }


</script>

<template>

  <div>

    <nav>

      <router-link to="/"> Challenges </router-link>
      <router-link to="/results"> Resultados </router-link>

    </nav>

    <hr/>

    <RouterView/>

  </div>


</template>

<style scoped></style>
