// src/types/global.d.ts
interface ImportMetaEnv {
  readonly VITE_ROUTER_MODE: "hash" | "history",
  readonly VITE_GLOB_APP_TITLE:string,
}


declare namespace Menu{ 
    export interface MenuPotion{ 
      path: string,
      name: string,
      component?: string | (() => Promise<any>),
      redirect?: string,
      meta?: MenuPro,
      children?:MenuPotion[],
    }
  export interface MenuPro { 
    title: string,
    icon: string,
    isHide: string,
    isKeepAlive: string,
    isAffix: string,
    isLink?: string,
    isFull?:string,
  }
}


declare namespace 