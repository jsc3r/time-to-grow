import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';

export const getHome = () =>
  requestWithMetadata(client.queries.homepage({ relativePath: 'home.json' }), {
    priority: 'primary',
  });

export type HomeContent = Awaited<ReturnType<typeof getHome>>['data']['homepage'];
