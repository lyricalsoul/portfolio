export function mediaSrc(image: { url?: string } | string | null | undefined) {
  const url = typeof image === 'object' ? image?.url : image
  if (!url) return undefined
  try {
    return new URL(url).pathname
  } catch {
    return url
  }
}
