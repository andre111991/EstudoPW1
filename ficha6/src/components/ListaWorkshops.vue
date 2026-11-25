<template>
    <div>

        <!-- so mostra este p se a lista de workshops estiver vazia -->

        <p v-if="workshops.length === 0">Sem workshops disponíveis</p> 


        <!-- Usar o :key para identificar cada elemento da lista de forma única, neste caso o id do workshop -->

        <ul>
            <li v-for="workshop in workshops" :key="workshop.id">   
                {{ workshop.titulo }} - {{ workshop.preco }} €
                <button @click="alternarFavorito(workshop.id)">
                    {{ favoritos.includes(workshop.id) ? 'Retirar favorito' : 'Favorito' }}
                </button>
                <button @click="removerWorkshop(workshop.id)">Remover</button>
            </li>
        </ul>

        

    </div>
</template>

<script>
    export default {
        name: "ListaWorkshops",
        props: {
            workshops: {
                type: Array,
                required: true
            },
            favoritos: {
                type: Array,
                default: () => []  //funcao que devolve uma lista vazia por defeito
            }
        },
        emits: ["alternar-favorito", "remover-workshop"],
        methods: {
            alternarFavorito(id) {
                this.$emit("alternar-favorito", id);
            },
            removerWorkshop(id) {
                this.$emit("remover-workshop", id);
            }
        },
        
    }
</script>

<style lang="scss" scoped>

</style>