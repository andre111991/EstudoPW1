<template>
  <div>
    <h2>Catálogo de Workshops</h2>
    <ul>
      <li v-for="workshop in workshops" :key="workshop.id">
        <RouterLink :to="`/workshops/${workshop.id}`">
          {{ workshop.titulo }}
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<script>

    import { workshops } from '@/data/workshops';
    export default {
        name:"WorkshopsView",
        data() {
            return {
                workshops
            }
        },
        
    }
</script>

<style lang="scss" scoped>

</style>