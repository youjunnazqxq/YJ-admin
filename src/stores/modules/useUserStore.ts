import { type UserInfo } from "../interface"
import { defineStore } from "pinia"
import { ref } from "vue";
import piniaPersistConfig from "../helper/persist"

export const useUserStore = defineStore("YJ-useUser", () => { 
    const token = ref<string>();

    const userInfo = ref<UserInfo>({
        name: "",
        avatar:""
    });

    const setToken = (newToken: string) => {
        token.value = newToken;
    }

    const setUserInfo = (newUserInfo: UserInfo) => {
        userInfo.value = newUserInfo;
    }


    return {
        token,
        userInfo,
        setToken,
        setUserInfo,
    }
},
    {
        persist: piniaPersistConfig("YJ - useUser")
})