<template>
    <div>
        <p>Valor: {{ valor }}</p>
        <button @click="aumentar">Aumentar</button>
        <button @click="repor">Repor</button>

    </div>
</template>

<script>
    export default {
        name: "contador",
        data() {
            return {
                valor: 0
            }
        },
        methods: {
            aumentar() {
                this.valor++;
            },
            repor() {
                this.valor = 0;
            }
        },
        
        
    }
</script>

<style lang="scss" scoped>

</style>