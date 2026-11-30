import defaultLogo from '../assets/favicon.svg?url&no-inline';

export function imageSource(value: string | null | undefined, fallback: string): string {
  const source = value?.trim() ?? '';
  return /^(?:\/(?!\/)|https:\/\/)[^\\\u0000-\u001f]+$/u.test(source)
    ? source
    : fallback;
}

export const logoSource = (value: string | null | undefined) => imageSource(value, defaultLogo);
