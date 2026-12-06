import type { QueryResult } from '@tinacms/astro/data';
import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { HomepageQuery, LegalPageQuery } from '../../tina/__generated__/types';
import ContactContent from '../components/ContactContent.astro';
import HomeContent from '../components/HomeContent.astro';
import LegalContent from '../components/LegalContent.astro';
import { getHome, getLegalPage, type LegalPageName } from './content';

export const homeWrapper = { tag: 'div', className: 'site-page' } as const;
export const legalWrapper = { tag: 'div' } as const;

const homeData = {
  fetch: getHome,
  wrapper: homeWrapper,
  propsFromData: (result: unknown) => ({
    content: (result as QueryResult<HomepageQuery>).data.homepage,
  }),
};

function legalIsland(name: LegalPageName): IslandRegistry[string] {
  return {
    fetch: () => getLegalPage(name),
    component: LegalContent,
    wrapper: legalWrapper,
    propsFromData: (result) => ({
      content: (result as QueryResult<LegalPageQuery>).data.legalPage,
    }),
  };
}

export const islands: IslandRegistry = {
  homepage: { ...homeData, component: HomeContent },
  contact: { ...homeData, component: ContactContent },
  'legal-notice': legalIsland('legal-notice'),
  privacy: legalIsland('privacy'),
};
