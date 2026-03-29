<template>
    <div>
        <el-form ref = loginFormRef :model = loginForm :rules="loginRules">
            <el-form-item prop = "username">
                <el-input v-model=" loginForm.username" placeholder=" ">

                </el-input>
            </el-form-item>
            <el-form-item prop = "password">
                <el-input v-model=" loginForm.password" placeholder=" ">

                </el-input>
            </el-form-item>
            <el-button type = "primary" @click="login(loginFormRef!)" :loading = "loading">

            </el-button>
        </el-form>
    </div>
</template>


<script setup lang = "ts">
import { ref } from "vue";
import type { FormInstance } from "element-plus"
import { type Login } from "@/api/interface"
import { getLoginApi } from "@/api/modules/login"
import {useRouter } from "vue-router"
import { initDynamicRoute } from "@/routers/modules/dynamicRouter"
import {useUserStore } from "@/stores/modules/useUserStore"
import {HOME_URL } from "@/config/index"
const router = useRouter();
const userStore = useUserStore();

const loading = ref(false);
const loginFormRef = ref<FormInstance>();
const loginForm = ref<Login.ReqLogin>({
    username: "",
    password:"",
})

const loginRules = ref({
    username: [{ required: true, message: 'no', trigger: 'blur' }],
    password: [{required:true,message:"no",triggerL:'blur'}]
    
})

const login = async (loginFormRef:FormInstance) => { 
    if (!loginFormRef) return;
    loginFormRef.validate(async valid => { 
        if (!valid) return;
        loading.value = true;

        try {
            const { data } = await getLoginApi(loginForm.value);
            userStore.setToken(data.access_token);
            await initDynamicRoute();


            router.push(HOME_URL);
        } finally { 
            loading.value = false;
        }
    })
}
</script>

<style scoped lang=" css">

</style>