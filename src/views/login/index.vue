<template>
    <div class = "login-wrapper flx-center">
        <div class = "login-box">
            <div class = "login-left">
                <img src="../../assets/images/login/login_two.jpg" class ="login-left-img"/>
            </div>
            <div class = "login-form">
                <div class = "login-logo">
                    <img class = "login-icon" src="../../assets/vue.svg" alt=""/>
                    <h2 class = "login-text">YJ-Admin</h2>
                </div>
            <LoginForm/>
            </div>
        </div>
    </div>
</template>

<script setup lang = "ts">
import LoginForm from "@/views/login/components/form.vue";
</script>

<style lang = "css" scoped>
@import url("@/views/login/index.css");
@import url("../../theme/common.css")
</style>
