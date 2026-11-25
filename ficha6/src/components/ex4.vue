<template>
    <div>

        <p>Preço Unitário: {{ preco }}€</p>

        <p>Quantidade: {{ quantidade }}</p>

        <p>Total: {{ total.toFixed(2) }} €</p>




        <AjustadorQuantidade :quantidade="quantidade" @alterar-quantidade="atualizarQuantidade" />

    </div>
</template>

<script>

    import AjustadorQuantidade from "@/components/AjustadorQuantidade.vue";
    export default {
        name: "ex4",
        components: {
            AjustadorQuantidade
        },
        data() {
            return {
                quantidade: 1,
                preco :12.5
            }
        },
        methods: {
            atualizarQuantidade(valor) {
                if (this.quantidade >= 1) {
                    this.quantidade += valor;
                }
                
            }
        },
        computed: {
            total() {
                return this.quantidade * this.preco;
            }
        }
        
    }
</script>

<style lang="scss" scoped>

</style>