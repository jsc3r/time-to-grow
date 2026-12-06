const live = import.meta.env.SITE_LIVE === 'true';
const endpoint = (import.meta.env.FORMPOST_URL ?? '').trim();

if (live && !/^https:\/\/(?:www\.)?formpost\.eu\/f\/[a-zA-Z0-9_-]+\/?$/.test(endpoint)) {
  throw new Error('SITE_LIVE=true requires a valid FormPost URL at https://www.formpost.eu/f/…');
}

export const siteLive = live;
export const formPreview = import.meta.env.DEV && !live;
export const formAction = live ? endpoint : formPreview ? '/contact-preview/' : undefined;
