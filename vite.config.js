import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' works on GitHub Pages project sites (essaadicharaf.github.io/portfolio/)
export default defineConfig({ plugins: [react()], base: './' });
