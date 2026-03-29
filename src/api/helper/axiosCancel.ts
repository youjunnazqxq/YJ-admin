import { type CustomAxiosRequestConfig } from "../interface/index"
import qs from "qs";

const pendingMap = new Map<string, AbortController>();

const sortedStringfy = (obj: any) => {
    return qs.stringify(obj, {arrayFormat:"repeat",sort:(a,b)=>a.localeCompare(b)});
} 

const getUrl = (config: CustomAxiosRequestConfig) => {
    return [config.method, config.url, sortedStringfy(config.data), sortedStringfy(config.params)].join("&");
}


export class AxiosCancel  { 
    
    addPending(config:CustomAxiosRequestConfig) { 
        this.removePending(config);
        const url = getUrl(config);
        const abortController = new AbortController();
        config.signal = abortController.signal;
        pendingMap.set(url, abortController);
    }

    removePending(config:CustomAxiosRequestConfig) { 
        const url = getUrl(config);
        if (pendingMap.has(url)) { 
            pendingMap.get(url)?.abort;
            pendingMap.delete(url);
        }
    }

    removeAllPending() { 
        pendingMap.forEach(item => { item.abort(); })
        pendingMap.clear();
    }
    
}