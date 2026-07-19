export function mediaSrc(image: { url?: string } | string | null | undefined) {
  const url = typeof image === 'object' ? image?.url : image
  if (!url) return undefined
  return url
}
