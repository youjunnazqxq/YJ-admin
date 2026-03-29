/**
 * @file 权限管理 Store
 * @description 负责管理用户菜单权限、按钮权限、面包屑导航以及当前路由状态
 */

import { defineStore } from "pinia"
import { getMenuListApi, getButtonListApi } from "@/api/modules/login"
import { ref ,computed} from "vue";
import { type Login } from "@/api/interface/index"
import { getShowMenuList,getFlatMenuList,getBreadcrumbList} from "@/utils";

export const useAuthStore = defineStore("YJ-auth", () => { 
    const authButtonList = ref<Login.ResAuthButton>({});
    const authMenuList = ref<Menu.MenuPotion[]>([]);
    const routeName = ref<string>();

    const authButtonGet = computed(() => authButtonList.value );
    const authMenuGet = computed(() => authMenuList.value);
    const authMenuShowGet = computed(() => getShowMenuList(authMenuList.value));
    const authMenuFlatGet = computed(() => getFlatMenuList(authMenuList.value));
    const authMenuBreadcrumbListGet = computed(() => getBreadcrumbList(authMenuList.value));



    const getButtonList = async () => {
        const { data } = await getButtonListApi();
        authButtonList.value = data;
    }

    const getMenuList = async () => {
        const { data } = await getMenuListApi();
        authMenuList.value = data;
    }

    const setRouteName = (newName :string) => { 
        routeName.value = newName;
    }

    return {
        authButtonGet,
        authMenuBreadcrumbListGet,
        authMenuGet,
        authMenuShowGet,
        authMenuFlatGet,
        getButtonList,
        getMenuList,
        setRouteName,
    }
})
