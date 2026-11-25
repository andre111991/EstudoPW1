<template>
    <div>

        <h1>{{ nome }}</h1>
        <p>Preço: {{ Number(preco).toFixed(2) }} €</p>

    </div>
</template>

<script>
    export default {
        name: "CartaoProduto",
        props: {
            nome: String,
            preco: [String, Number]
        }
    }
</script>

<style lang="scss" scoped>

</style>