<template>
    <div>

        <PainelMensagem titulo="Aviso" >

            <p>A manutenção do sistema está agendada para hoje às 22h</p>

        </PainelMensagem>

        <PainelMensagem titulo="Estado" />

        <PainelMensagem :titulo="contador">

            <p>Contador: {{ contador }}</p>

            <button @click="incrementar">Clique aqui</button>

        </PainelMensagem>


    </div>
</template>

<script>
    import PainelMensagem from '@/components/PainelMensagem.vue';

    export default {
        name:"ex6",
        components:{
            PainelMensagem
        },
        data() {
            return {
                contador: 0
            }
        },
        methods: {
            incrementar() {
                this.contador++
            }
        },
    }
</script>

<style lang="scss" scoped>

</style>