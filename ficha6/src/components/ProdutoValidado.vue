<template>
    <div>

        <h3>{{ nome }}</h3>
        <p>Preço: {{ preco }} {{ moeda }}</p>

    </div>
</template>

<script>
    export default {
        name: "ProdutoValidado",
        props: {
            nome: {
                type: String,
                required: true
            },
            preco: {
                type: Number,
                required: true,
                validator(value) {
                    return value > 0;
                }   
            },
            moeda:{
                type: String,
                default: "€"
            }
        },
        
    }
</script>

<style lang="scss" scoped>

</style>