import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Node 内置模块在 ESM 下需要 import
import { fileURLToPath } from "url";
import path, { dirname } from "path";
// 获取 __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
    },
    css: {
        modules: {
            localsConvention: "camelCase",
        },
        preprocessorOptions: {
            less: {
                javascriptEnabled: true,
            },
        },
    },
    build: {
        lib: {
            entry: path.resolve(__dirname, "src/index.ts"),
            name: "FayedComponents",
            fileName: (format) => `fayed-components-vite.${format}.js`,
            formats: ["es", "cjs", "umd"],
        },
        rollupOptions: {
            external: ["react", "react-dom", "antd"],
            output: {
                globals: {
                    react: "React",
                    "react-dom": "ReactDOM",
                    antd: "antd",
                },
            },
        },
        sourcemap: true,
    },
});
