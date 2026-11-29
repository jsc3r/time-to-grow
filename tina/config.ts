import { defineConfig } from 'tinacms';

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.WORKERS_CI_BRANCH || 'main',
  clientId: process.env.PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: 'admin', publicFolder: 'public' },
  schema: {
    collections: [
      {
        name: 'homepage',
        label: 'Home page',
        path: 'src/content/homepage',
        format: 'json',
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/',
        },
        fields: [
          { type: 'string', name: 'name', label: 'Midwife’s name', isTitle: true, required: true },
          { type: 'string', name: 'region', label: 'Town and service area', required: true },
          { type: 'string', name: 'title', label: 'Headline', required: true },
          { type: 'string', name: 'introduction', label: 'Introduction', ui: { component: 'textarea' }, required: true },
          { type: 'string', name: 'about', label: 'About me', ui: { component: 'textarea' }, required: true },
          {
            type: 'object',
            name: 'services',
            label: 'Services',
            list: true,
            ui: { itemProps: (item) => ({ label: item?.title || 'Service' }) },
            fields: [
              { type: 'string', name: 'title', label: 'Title', required: true },
              { type: 'string', name: 'text', label: 'Description', ui: { component: 'textarea' }, required: true },
            ],
          },
        ],
      },
    ],
  },
});
