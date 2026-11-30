export function contactEmail(value: string | null | undefined): string | undefined {
  const email = value?.trim() ?? '';
  return /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i.test(email)
    ? email
    : undefined;
}

export function internationalNumber(value: string | null | undefined): string | undefined {
  const number = value?.trim()
    .replace(/^(\+|00)([1-9]\d{0,2})[\s.-]*\(0\)/, '$1$2')
    .replace(/[\s().-]/g, '')
    .replace(/^00/, '+') ?? '';
  return /^\+[1-9]\d{6,14}$/.test(number) ? number : undefined;
}
