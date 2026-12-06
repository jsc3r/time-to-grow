import type { QueryResult } from '@tinacms/astro/data';
import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { HomepageQuery } from '../../tina/__generated__/types';
import ContactContent from '../components/ContactContent.astro';
import HomeContent from '../components/HomeContent.astro';
import { getHome } from './content';

export const homeWrapper = { tag: 'div', className: 'site-page' } as const;

const homeData = {
  fetch: getHome,
  wrapper: homeWrapper,
  propsFromData: (result: unknown) => ({
    content: (result as QueryResult<HomepageQuery>).data.homepage,
  }),
};

export const islands: IslandRegistry = {
  homepage: { ...homeData, component: HomeContent },
  contact: { ...homeData, component: ContactContent },
};
