import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';

export async function getHome() {
  const document = await client.queries.homepage({ relativePath: 'home.json' }).catch((cause: unknown) => {
    const hint = import.meta.env.DEV
      ? ' Make sure TinaCMS is running with npm run dev so it regenerates the local client.'
      : ' Check the TinaCMS connection for this build.';
    throw new Error(`Could not load home.json from TinaCMS.${hint}`, { cause });
  });
  const result = await requestWithMetadata(document, { priority: 'primary' });
  if (!result.data.homepage) {
    throw new Error('TinaCMS returned no homepage data for home.json.');
  }
  return result;
}

export type HomeContent = Awaited<ReturnType<typeof getHome>>['data']['homepage'];

export type LegalPageName = 'legal-notice' | 'privacy';

export async function getLegalPage(name: LegalPageName) {
  const document = await client.queries.legalPage({ relativePath: `${name}.md` });
  const result = await requestWithMetadata(document, { priority: 'primary' });
  if (!result.data.legalPage) {
    throw new Error(`TinaCMS returned no legal page data for ${name}.md.`);
  }
  return result;
}

export type LegalContent = Awaited<ReturnType<typeof getLegalPage>>['data']['legalPage'];

export const sectionLabels = (content: HomeContent) => ({
  services: content.servicesLabel?.trim() || 'Services',
  about: content.aboutLabel?.trim() || 'About me',
  contact: content.contactLabel?.trim() || 'Contact',
});
