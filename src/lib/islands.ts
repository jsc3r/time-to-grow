import type { QueryResult } from '@tinacms/astro/data';
import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { StartseiteQuery } from '../../tina/__generated__/types';
import HomeContent from '../components/HomeContent.astro';
import { getHome } from './content';

export const homeWrapper = { tag: 'div' } as const;

export const islands: IslandRegistry = {
  startseite: {
    fetch: () => getHome(),
    component: HomeContent,
    wrapper: homeWrapper,
    propsFromData: (result) => ({
      content: (result as QueryResult<StartseiteQuery>).data.startseite,
    }),
  },
};
