import { createPinia } from "pinia";
import piniaPlugPersistedState  from "pinia-plugin-persistedstate";

const pinia = createPinia();
pinia.use(piniaPlugPersistedState);

export default pinia;