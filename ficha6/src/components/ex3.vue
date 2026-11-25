<template>
    <div>
        <!-- Certo -->
        <ProdutoValidado nome="Teclado" :preco="35"/>
        <ProdutoValidado nome="Rato" :preco="18" moeda="USD"/>

        <!-- Ver a consola com os erros, no entanto as coisas rendirizam na mesma  -->
        <ProdutoValidado  :preco="35"/>
        <ProdutoValidado nome="Rato" :preco="-18" moeda="USD"/>
        

    </div>
</template>

<script>
    import ProdutoValidado from '@/components/ProdutoValidado.vue';
    export default {
        name: "ex3",
        components: {ProdutoValidado}
        
    }
</script>

<style lang="scss" scoped>

</style>