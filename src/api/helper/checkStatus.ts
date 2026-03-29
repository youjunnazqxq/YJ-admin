import { ElMessage } from "element-plus"

export const checkStatus = (status:number,msg:string) => { 
    switch (status) { 
        case 401:
            ElMessage.error(msg);
            break;
        case 403:
            ElMessage.error("无权限喵");
            break;
        case 404:
            ElMessage.error("无资源")
            break;
        case 500:
            ElMessage.error("服务器错误");
            break;
        case 502:
            ElMessage.error("网关错误 (502)");
            break;
        case 503:
            ElMessage.error("服务不可用 (503)");
            break;  
        case 504:
            ElMessage.error("网关超时 (504)");
            break;
        default:
            ElMessage.error(msg || "网络请求错误");
    }
}