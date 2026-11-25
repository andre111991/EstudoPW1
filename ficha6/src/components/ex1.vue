<template>
    <div>

       <Contador/>
        <Contador/>
        <Contador/>


    </div>
</template>

<script>

import Contador from "@/components/contador.vue"

export default {
    name: "ex1",
    components: { 
        Contador 
    },
} 
</script>

<style lang="scss" scoped></style>