import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const checkout = join(root, '.content');
const repository = 'https://github.com/jsc3r/time-to-grow-content.git';

if (!existsSync(join(checkout, '.git'))) {
  const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
  const token = process.env.CONTENT_REPO_TOKEN;
  if (token) {
    const index = Number(env.GIT_CONFIG_COUNT ?? 0);
    env.GIT_CONFIG_COUNT = String(index + 1);
    env[`GIT_CONFIG_KEY_${index}`] = `http.${repository}.extraHeader`;
    const authorization = Buffer.from(`x-access-token:${token}`).toString('base64');
    env[`GIT_CONFIG_VALUE_${index}`] = `Authorization: Basic ${authorization}`;
  }
  const result = spawnSync('git', ['clone', '--depth', '1', repository, checkout], { env, stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error('Could not clone time-to-grow-content. Check GitHub access or clone it into .content before running this command.', { cause: result.error });
  }
}

for (const document of ['homepage/home.json', 'legal/legal-notice.md', 'legal/privacy.md']) {
  if (!existsSync(join(checkout, 'src/content', document))) {
    throw new Error(`The content repository is missing src/content/${document}.`);
  }
}

mkdirSync(join(checkout, 'public/media'), { recursive: true });
