import { defineConfig } from 'tinacms';

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.WORKERS_CI_BRANCH || 'main',
  clientId: process.env.PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: 'admin', publicFolder: 'public' },
  schema: {
    collections: [
      {
        name: 'startseite',
        label: 'Startseite',
        path: 'src/content/startseite',
        format: 'json',
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/',
        },
        fields: [
          { type: 'string', name: 'name', label: 'Name der Hebamme', isTitle: true, required: true },
          { type: 'string', name: 'region', label: 'Ort und Einzugsgebiet', required: true },
          { type: 'string', name: 'titel', label: 'Überschrift', required: true },
          { type: 'string', name: 'einleitung', label: 'Einleitung', ui: { component: 'textarea' }, required: true },
          { type: 'string', name: 'vorstellung', label: 'Über mich', ui: { component: 'textarea' }, required: true },
          {
            type: 'object',
            name: 'leistungen',
            label: 'Leistungen',
            list: true,
            ui: { itemProps: (item) => ({ label: item?.titel || 'Leistung' }) },
            fields: [
              { type: 'string', name: 'titel', label: 'Titel', required: true },
              { type: 'string', name: 'text', label: 'Beschreibung', ui: { component: 'textarea' }, required: true },
            ],
          },
        ],
      },
    ],
  },
});
