<template>
    <div>

        <nav>
            <RouterLink to="/workshops/1">Workshop 1</RouterLink> |
            <RouterLink to="/workshops/2">Workshop 2</RouterLink>
        </nav>

        <h2>Detalhes do Workshop</h2>

        <p v-if="workshop"> {{ workshop.titulo }} - {{ workshop.vagas }} vagas </p>

        <p v-else> Workshop não encontrado</p>

        <RouterLink to="/workshops">Voltar ao catálogo</RouterLink>

    </div>
</template>

<script>
    import { workshops } from '@/data/workshops';

    export default {
        name:"WorkshopView",
        computed: {
            workshop() {
                const id = Number(this.$route.params.id)
                return workshops.find(w => w.id == id)
            }
        },
        watch: {
            "$route.param.id"(novoID){
                console.log("Novo ID:", novoID)
            }
        }, 
    }
</script>

<style lang="scss" scoped>

</style>