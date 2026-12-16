import { configDefaults, defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
    plugins: [
        vue()
    ],
    resolve: {
        alias: {
            // The documentation demos import the package by name, as the docs site does.
            '@charpente-ui/vue': fileURLToPath(new URL('./src/index.ts', import.meta.url))
        }
    },
    test: {
        watch: false,
        environment: 'jsdom',
        exclude: [
            ...configDefaults.exclude,
            'e2e/**'
        ],
        reporters: [
            'default',
            'junit'
        ],
        outputFile: {
            junit: 'junit.xml'
        },
        coverage: {
            provider: 'v8',
            reporter: [
                'text',
                'json',
                'html'
            ],
            // The whole library, entry point included; tests and declarations are not code.
            include: [
                'src/**/*.{ts,vue}'
            ],
            exclude: [
                'src/**/__tests__/**',
                'src/**/*.d.ts'
            ],
            // Every line and branch is covered: any regression fails the run.
            thresholds: {
                lines: 100,
                functions: 100,
                branches: 100,
                statements: 100
            }
        }
    }
});
