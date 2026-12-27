import { createPageResolver } from '@filament-hq/ui/pages';
import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react';

const pages = import.meta.glob<{ default: ResolvedComponent }>('./pages/**/*.tsx');

void createInertiaApp({
    resolve: createPageResolver(async (name) => {
        const loader = pages[`./pages/${name}.tsx`] ?? pages[`./Pages/${name}.tsx`];
        if (!loader) {
            throw new Error(`Inertia page not found: ${name}`);
        }
        return (await loader()).default;
    }),
    serverHead: true,
    progress: {
        color: 'var(--primary, var(--primary-500))',
    },
});
