<template>
    <div>

        <h1>ResultsView</h1>

        <h3> {{ numeroDesafiosDesbloqueados }} -- {{ numeroTotalPontos }} </h3>

        <div v-if="numeroDesafiosDesbloqueados === listarDesafios.length">

            <p>Parabéns! Conseguiste escapar!</p>

        </div>

        <p v-else>Ainda estás preso na sala!</p>



    </div>
</template>

<script>
    import { mapState,mapActions } from 'pinia';
    import { useChallengeStore } from "@/stores/challengeStore"
    export default {
        name: "ResultsView",

        computed: {
            ...mapState(useChallengeStore,["numeroDesafiosDesbloqueados","numeroTotalPontos","listarDesafios"])
        },


        
    }
</script>

<style lang="scss" scoped>

</style>