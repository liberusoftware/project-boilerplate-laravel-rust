import filament from '@filament-hq/ui-vite-plugin';
import inertia from '@inertiajs/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite-plus';

export default defineConfig({
    plugins: [
        filament({ path: './ui' }),
        laravel({
            input: ['resources/css/filament/admin/theme.css', 'resources/js/app.tsx'],
            refresh: ['resources/views/**'],
            detectTls: false,
        }),
        inertia(),
        react(),
    ],
    server: {
        host: 'localhost',
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    },
});
