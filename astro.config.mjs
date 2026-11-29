import { defineConfig, sessionDrivers } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';

const onCloudflare = process.env.DEPLOY_ADAPTER === 'cloudflare' || Boolean(process.env.WORKERS_CI);

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  session: { driver: sessionDrivers.memory() },
  adapter: onCloudflare ? cloudflare({ imageService: 'passthrough' }) : node({ mode: 'standalone' }),
  integrations: [tina()],
  vite: {
    plugins: [tinaAdminDevRedirect()],
    ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] },
  },
});
