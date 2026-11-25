<template>
    <div>

        <p>Total de Workshops: {{ workshops.length }}</p>
        <p>Total de Favoritos: {{ favoritos.length }}</p>

        <ListaWorkshops :workshops="workshops" :favoritos="favoritos" @alternar-favorito="alternarFavorito" @remover-workshop="removerWorkshop"/>
        

    </div>
</template>

<script>

    import ListaWorkshops from "@/components/ListaWorkshops.vue";
    export default {
        name: "ex5",
        components:{ListaWorkshops},
        data() {
            return {
                workshops: [
                    {id: 1, titulo: "Introducao ao VUE", preco: 25},
                    {id: 2, titulo: "Eventos e Formularios", preco: 30},
                    {id: 3, titulo: "Interface com VUE", preco: 40}
                ],
                favoritos:[]
            }
        },
        methods: {
            alternarFavorito(id) {
                if (!this.workshops.some(item => item.id === id)) return
                this.favoritos = this.favoritos.includes(id) 
                    ? this.favoritos.filter(item => item !== id) 
                    : [...this.favoritos, id]
            },
            removerWorkshop(id){
                this.workshops = this.workshops.filter(item => item.id !== id)
                this.favoritos = this.favoritos.filter(item => item !== id)
            }
        },
    }


</script>

<style lang="scss" scoped>

</style>