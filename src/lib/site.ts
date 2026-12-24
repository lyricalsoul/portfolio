export const baseUrl = 'https://lyricalsoul.io'
export const siteName = "renan's blog"

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).toLowerCase()

/** Links that leave the site open in a new tab. */
export const outside = (href: string) => (/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})
