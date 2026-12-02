<template>
    <div>

        <h2> {{ challenge.name }} -- {{ challenge.points }}</h2>

        <div v-if="!challenge.unlocked">

             <input type="text" v-model="codigoInput"/>

             <button @click="Validar">Validar</button>

        </div>

        <p v-else>Desbloquado</p>
        

    </div>
</template>

<script>
    import { mapActions } from 'pinia';
    import { useChallengeStore } from "@/stores/challengeStore"
    export default {
        name: "Challenge",
        props: {
            challenge: {
                type: Object,
                required:true 
            },
        },
        data() {
            return {
                codigoInput: ""
            }
        },
        methods: {
            ...mapActions(useChallengeStore,["desbloquearDesafio"]),
            Validar() {
                if(this.codigoInput === this.challenge.code){
                    this.desbloquearDesafio(this.challenge.id)
                }else{
                    alert("Codigo Incorreto")
                }
                
            }
        },
    }
</script>

<style lang="scss" scoped>

</style>