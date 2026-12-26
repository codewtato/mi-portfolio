import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        // Al achicar el CSS, Vite borraba el `translate` de las reglas que también tienen `transform` y corría las palabras de lugar.
        cssMinify: false,
        rollupOptions: { input: ['index.html', 'en/index.html'] },
    },
});
