import { type PersistenceOptions } from "pinia-plugin-persistedstate"

const piniaPersistConfig = (key: string, pick?: string[]) => { 
    const persist: PersistenceOptions = {
        key,
        storage: localStorage,
        pick
    }
    return persist;
}
export default piniaPersistConfig;