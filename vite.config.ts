// vite.config.ts
import { defineConfig, loadEnv, type ConfigEnv, type UserConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { wrapperEnv } from "./build/getEnv";
import { createProxy } from "./build/proxy";
import { resolve } from "path"; // 新增：引入 path 模块

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  // 获取当前环境的配置
  const env = loadEnv(mode, process.cwd());
  const viteEnv = wrapperEnv(env);

  return {
    plugins: [vue()],
    // 新增：配置路径别名
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src")
      }
    },
    server: {
      port: viteEnv.VITE_PORT,
      open: true,
      // 直接调用我们的工具函数生成代理！
      proxy: createProxy(viteEnv.VITE_PROXY)
    }
  };
});