<template>
    <div class="error-container">
        <img src="@/assets/images/error/404.svg" class = "error-img" alt="404"/>
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
    .error-container{
        display: flex;
        align-items: center;
        justify-content: center;
        width:100%;
        height:100vh;
        background-color: linear-gradient(180deg, #f0f5ff 0%, #ffffff 100%);
        
    }
    .error-img{
        width:vw;
        height:vh;
        object-fit:cover;
        image-rendering: pixelated;
        display:block;
    }
</style>