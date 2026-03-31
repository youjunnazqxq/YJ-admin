import { createRouter, createWebHashHistory,createWebHistory,  } from "vue-router";
import { staticRoutes, errorRoutes } from "./modules/staticRouter"
import { useAuthStore } from "@/stores/modules/authStore"
import { useUserStore} from "@/stores/modules/useUserStore"
import nProgress from "@/config/nprogress"
import { LOGIN_URL, ROUTER_WHITE_LIST } from "@/config"
import { initDynamicRoute} from "@/routers/modules/dynamicRouter"
const mode = import.meta.env.VITE_ROUTER_MODE;

const routerMode = {
    hash: createWebHashHistory(),
    history:createWebHistory()
}

const router = createRouter({
    history: routerMode[mode],
    routes: [...staticRoutes,...errorRoutes],
    strict: false,
    scrollBehavior: () => ({ left: 0, top: 0 }),
})


router.beforeEach(async (to, from, next) => { 
    const useStore = useUserStore();
    const authStore = useAuthStore();

    //1.开启进度条
    nProgress.start();

    //2.动态设置标题
    const title = import.meta.env.VITE_GLOB_APP_TITLE;
    document.title = to.meta.title ? to.meta.title as string : title;

    //3.判断是否在登录页面，有token就返回from页面，没有就放行
    if (to.path.toLocaleLowerCase() === LOGIN_URL) { 
        if (useStore.token) { 
            return (next(from.fullPath));
        }
        return next();
    }

    //4.判断详情页是否在白名单里面
    if (ROUTER_WHITE_LIST.includes(to.path)) return next();
    
    //5.判断是否有token 如果没有就重新回到登录页面,注意这边的{}内的replace
    if (!useStore.token) return next({ path: LOGIN_URL, replace: true });
    
    //6.判断是否还有传来的标签页
    if (!authStore.authMenuFlatGet) { 
        await initDynamicRoute;
        next({ ...to, replace: true });
    }

    //7.
    authStore.setRouteName(to.name as string);

    next();
})

export const resetRouter = () => { 
    const authStore = useAuthStore();
    authStore.authMenuFlatGet.forEach(item => {
        const { name } = item;
        if (name && router.hasRoute(name)) { 
            router.removeRoute(name);
        }
    })
}


export default router;