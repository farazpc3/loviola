export function isExternalImageUrl(src: string): boolean {
  return /^https?:\/\//i.test(src);
}
