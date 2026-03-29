import { type Login } from "../interface";
import http from "../index"

export const getLoginApi = (params: Login.ReqLogin) => { 
    return http.post<Login.ResLogin>("/login", params, { loading: false });
}


export const getMenuListApi = () => { 
    return http.get<Menu.MenuPotion[]>("/menu/list", { loading: false });
}

export const getButtonListApi = () => { 
    return http.get<Login.ResAuthButton>("/auth/buttons");
}