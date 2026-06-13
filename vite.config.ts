import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import monkey, { cdn } from 'vite-plugin-monkey';
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        monkey({
            entry: 'src/main.ts',
            userscript: {
                name: 'Hitomi.la gallery viewer',
                namespace: 'hitomi.bakatrouble.me',
                match: ['https://hitomi.la/reader/*'],
                grant: ['GM.addStyle', 'unsafeWindow'],
            },
            build: {
                externalGlobals: {
                    vue: cdn.jsdelivr('Vue', 'dist/vue.global.prod.js'),
                },
            },
        }),
        tailwindcss(),
    ],
});
