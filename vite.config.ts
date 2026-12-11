import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const relativeCssPublicUrls: Plugin = {
  name: 'relative-css-public-urls',
  enforce: 'post',
  generateBundle(_, bundle) {
    for (const [fileName, asset] of Object.entries(bundle)) {
      if (fileName.endsWith('.css') && asset.type === 'asset' && typeof asset.source === 'string') {
        asset.source = asset.source.replace(/url\((['"]?)\/(media|plans)\//g, 'url($1../$2/');
      }
    }
  },
};

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins = [react(), tailwindcss()];
  try {
    // @ts-expect-error The optional preview plugin is supplied without type declarations.
    const m = await import('./.vite-source-tags.js');
    plugins.push(m.sourceTags());
  } catch { /* Production does not require editor metadata. */ }

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    base: './',
    plugins: [...plugins, relativeCssPublicUrls],
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
  };
})
