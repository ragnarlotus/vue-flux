import { resolve } from 'node:path';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';

export default defineConfig({
	plugins: [
		vue(),
		dts({
			tsconfigPath: './tsconfig.build.json',
		}),
	],
	build: {
		copyPublicDir: false,
		lib: {
			entry: {
				'vue-flux': resolve(import.meta.dirname, 'src/lib.ts'),
				'complements/index': resolve(import.meta.dirname, 'src/complements/index.ts'),
				'transitions/index': resolve(import.meta.dirname, 'src/transitions/index.ts'),
			},
			name: 'VueFlux',
			formats: ['es', 'cjs'],
			fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
			cssFileName: 'vue-flux',
		},
		rollupOptions: {
			external: ['vue'],
			output: {
				globals: {
					vue: 'Vue',
				},
			},
		},
	},
});
