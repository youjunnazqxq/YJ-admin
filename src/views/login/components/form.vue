<template>
        <el-form ref = loginFormRef :model = loginForm :rules="loginRules">
            <el-form-item prop = "username">
                <el-input v-model=" loginForm.username" placeholder="用户名:youjun">
                    <template #prefix>
                        <el-icon class = "el-input_icon">
                            <user/>
                        </el-icon>
                    </template>
                </el-input>
            </el-form-item>
            <el-form-item prop = "password">
                <el-input v-model=" loginForm.password" placeholder="密码:123456">
                    <template #prefix>
                        <el-icon class = "el-input_icon">
                            <Lock/>
                        </el-icon>
                    </template>
                </el-input>
            </el-form-item>
            <div class="login-btn">
            <el-button type = "primary" @click="login(loginFormRef!)" :loading = "loading">登录</el-button>
            </div>
        </el-form>
</template>


<script setup lang = "ts">
import { ref } from "vue";
import { type FormInstance } from "element-plus"
import { User, Lock } from "@element-plus/icons-vue";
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
    username: [{required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{required:true,message:"请输入密码",trigger:'blur'}]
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

<style scoped lang="css">
@import url("../index.css");
</style>