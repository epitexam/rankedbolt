import bunAdapter from '@sveltejs/adapter-bun';
import vercelAdapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Une seule config pour les deux cibles : DEPLOY_TARGET=vercel sur Vercel,
// sinon on produit un serveur Bun autonome (VPS / local).
const adapter =
	process.env.DEPLOY_TARGET === 'vercel'
		? vercelAdapter({ runtime: 'bun1.x' })
		: bunAdapter();

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter
		})
	]
});
