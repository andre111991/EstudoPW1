<template>
    <div>

        <p>{{ msg }}</p>

        <p v-html="msg"></p>

    </div>
</template>

<script>
    export default {
        data() {
            return {
                msg: "<strong>Bem-vindo ao Vue.js!</strong>"
            }
        },
        
    }
</script>

<style lang="scss" scoped>

</style>