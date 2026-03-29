import { useUserStore } from "@/stores/modules/useUserStore";
import {  useAuthStore } from "@/stores/modules/authStore";
import { LOGIN_URL } from "@/config/index"
import { ElNotification } from "element-plus"
import router from "../index";
import { type RouteRecordRaw } from "vue-router"


const mode = import.meta.glob("@/views/**/*.vue");

export const initDynamicRoute = async () => {
    const useStore = useUserStore();
    const authStore = useAuthStore();

    try {
        await authStore.getMenuList();
        await authStore.getButtonList();

        // 判断有没有才对呢权限
        if (!authStore.authMenuGet.length) { 
            ElNotification({
                title: "无权限访问",
                message: "当前账号无任何权限",
                type: "warning",
                duration:300
            })
            useStore.setToken("");
            router.replace(LOGIN_URL);
            return Promise.reject("no permission");
        }

        //加载动态路由
        authStore.authMenuFlatGet.forEach(item => {
            item.children && delete item.children;

            if (item.component) { 
                item.component = mode["/src/view" + item.component + ".vue"];
            }
            if (item.meta?.isFull) {
                router.addRoute(item as RouteRecordRaw)
            } else { 
                router.addRoute("layout", item as RouteRecordRaw);
            }
        })

    } catch (error) { 
        useStore.setToken("");
        router.replace(LOGIN_URL);
        return Promise.reject(error);
    }
}



