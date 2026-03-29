import axios, {
    type AxiosInstance,
    type AxiosResponse,
    type AxiosRequestConfig,
    type AxiosError
} from "axios";
import { type CustomAxiosRequestConfig ,type ResultData} from "./interface";
import {ResultEnum } from "@/enums/httpRequset"
import nprogress from "@/config/nprogress"
import { AxiosCancel } from "@/api/helper/axiosCancel";
import { useUserStore} from "@/stores/modules/useUserStore";
import { ElMessage } from "element-plus"
import { checkStatus} from "@/api/helper/checkStatus"

const config = {
    baseUrl: import.meta.env.VITE_API_URL,
    timeOut: ResultEnum.TIMEOUT,
    withCredentials: true,
    headers: {},
} 

const axiosCancel = new AxiosCancel();

class Request {
    service: AxiosInstance;

    public constructor(config: AxiosRequestConfig) {
        this.service = axios.create(config);

        this.service.interceptors.request.use((config: CustomAxiosRequestConfig) => {
            
            config.cancel ??= true;
            config.cancel && axiosCancel.addPending(config);

            config.loading ??= true;
            config.loading && nprogress.start();

            const userStore = useUserStore();
            if (userStore.token && config.headers) {
                config.headers.set("Authorization", `Bearer ${userStore.token}`);
            }

            return config;
        }, (error: AxiosError) => {
            return Promise.reject(error);
        }
        )


        this.service.interceptors.response.use(
            (response: AxiosResponse & { config: CustomAxiosRequestConfig }) => {
                const { data, config } = response;
                const userStore = useUserStore();
                config.loading && nprogress.done();

                if (data.code == ResultEnum.OVERDUE) {
                    userStore.setToken("");
                    //router.replace(LOGIN_URL)
                    ElMessage.error(data.msg);
                    return Promise.reject(data);
                }

                if (data.code != ResultEnum.SUCCESS) {
                    ElMessage.error(data.msg);
                    return Promise.reject(data);
                }

                return data;
            },
            (error: AxiosError) => {
                const { response } = error;
                nprogress.done();
                if (response) {
                    checkStatus(response.status, (response.data as any).msg);
                } else if (!window.navigator.onLine) {
                    ElMessage.error("网络无连接");
                } else {
                    ElMessage.error("wow")
                }
                return Promise.reject(error);
            }
        );
        
    }
    get<T>(url: string, params ?: object, _object = {}) : Promise < ResultData < T >> {
        return this.service.get(url, { params, ..._object });
    }
    post<T>(url: string, params?: object | string, _object = {}): Promise<ResultData<T>> {
    return this.service.post(url, params, _object);
    }

    put<T>(url: string, params?: object, _object = {}): Promise<ResultData<T>> {
    return this.service.put(url, params, _object);
    }

    delete<T>(url: string, params?: any, _object = {}): Promise<ResultData<T>> {
    return this.service.delete(url, { params, ..._object });
    }

    download(url: string, params?: object, _object = {}): Promise<BlobPart> {
    return this.service.post(url, params, { ..._object, responseType: "blob" });
    }

}
export default new Request(config);