<template>
    <div>

        <button @click="aumentar">+</button>
        <button @click="diminuir" :disabled="quantidade===1">-</button>

    </div>
</template>

<script>
    export default {
        name: "AjustadorQuantidade",
        props: {
            quantidade: {
                type: Number,
                required: true
            },
        },
        emits: ["alterar-quantidade"],
        methods: {
            aumentar() {
                this.$emit("alterar-quantidade", 1);
            },
            diminuir() {
                this.$emit("alterar-quantidade", -1);
            }
        },

    }
</script>

<style lang="scss" scoped>

</style>