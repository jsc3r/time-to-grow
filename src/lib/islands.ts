import type { QueryResult } from '@tinacms/astro/data';
import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { HomepageQuery } from '../../tina/__generated__/types';
import HomeContent from '../components/HomeContent.astro';
import { getHome } from './content';

export const homeWrapper = { tag: 'div', className: 'site-page' } as const;

export const islands: IslandRegistry = {
  homepage: {
    fetch: () => getHome(),
    component: HomeContent,
    wrapper: homeWrapper,
    propsFromData: (result) => ({
      content: (result as QueryResult<HomepageQuery>).data.homepage,
    }),
  },
};
