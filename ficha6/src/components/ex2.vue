<template>
    <div>

        <!-- prop estatica  -->
        <CartaoProduto nome="Caderno" preco="4.562" />
        <!-- prop dinamica -->
        <CartaoProduto :nome="nome" :preco="preco" /> 

        <label>Nome da Produto:</label>
        <input type="txt" v-model="nome" />

        <button @click="aumentarPreco">Aumentar Preço</button>


    </div>
</template>

<script>

    import CartaoProduto from "@/components/CartaoProduto.vue"

    export default {
        name: "ex2",
        components: {CartaoProduto},
        data() {
            return {
                nome: "Mochila",
                preco: 25
            }
        },
        methods: {
            aumentarPreco() {
                this.preco += 5;
            }
        },


    }
</script>

<style lang="scss" scoped>

</style>