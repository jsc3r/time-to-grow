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
          { type: 'string', name: 'servicesTitle', label: 'Services heading' },
          { type: 'string', name: 'aboutLabel', label: 'About section label' },
          { type: 'string', name: 'aboutTitle', label: 'About heading', description: 'Defaults to the midwife’s name.' },
          { type: 'string', name: 'about', label: 'About me', ui: { component: 'textarea' }, required: true },
          { type: 'string', name: 'contactLabel', label: 'Contact section label' },
          { type: 'string', name: 'contactTitle', label: 'Contact heading' },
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
          {
            type: 'object',
            name: 'palette',
            label: 'Color palette',
            fields: [
              { type: 'string', name: 'primary', label: 'Primary (buttons and labels)', ui: { component: 'color' } },
              { type: 'string', name: 'secondary', label: 'Secondary (highlighted backgrounds)', ui: { component: 'color' } },
              { type: 'string', name: 'accent', label: 'Accent (keyboard focus)', ui: { component: 'color' } },
              { type: 'string', name: 'background', label: 'Page background', ui: { component: 'color' } },
              { type: 'string', name: 'text', label: 'Headings and main text', ui: { component: 'color' } },
              { type: 'string', name: 'mutedText', label: 'Body copy and muted text', ui: { component: 'color' } },
              { type: 'string', name: 'buttonText', label: 'Button text', ui: { component: 'color' } },
              { type: 'string', name: 'border', label: 'Dividers', ui: { component: 'color' } },
              { type: 'string', name: 'controlBorder', label: 'Link and form borders', ui: { component: 'color' } },
            ],
          },
        ],
      },
    ],
  },
});
