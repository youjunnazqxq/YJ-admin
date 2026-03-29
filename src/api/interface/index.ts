import { type InternalAxiosRequestConfig } from "axios";


export interface Result { 
    code: string,
    msg:string,
}


export interface ResultData<T> extends Result { 
    data: T,
}

export interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig { 
    loading?: boolean,
    cancel?:boolean,
}

export namespace Login { 
    export interface ReqLogin { 
        username: string,
        password: string,
}
    export interface ResLogin { 
        access_token :string,
    }
    export interface ResAuthButton { 
        [key:string]:string[],
    }
}