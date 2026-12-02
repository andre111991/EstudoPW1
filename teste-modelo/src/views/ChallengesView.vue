<template>
    <div>

        <h1>ChallengesView</h1>

        <Challenge v-for="desafio in listarDesafios" :key="desafio.id" :challenge="desafio"/>

    </div>
</template>

<script>
    import Challenge from "@/components/Challenge.vue"
    import { mapState,mapActions } from "pinia"
    import { useChallengeStore } from "@/stores/challengeStore"

    export default {
        name: "ChallengesView",
        components: {Challenge},
        computed: {
            ...mapState(useChallengeStore,["challenges","listarDesafios","desafiosDesbloqueados","numeroDesafiosDesbloqueados","numeroTotalPontos"]),
        },


        
    }
</script>

<style lang="scss" scoped>

</style>