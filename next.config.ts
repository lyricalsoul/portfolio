import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  output: "standalone",
  // local auth is disabled; the admin login is the OIDC flow
  redirects: async () => [{ source: "/admin/login", destination: "/api/oidc/login", permanent: false }],
  images: {
    remotePatterns: [new URL("https://*.freetls.fastly.net/**"), new URL("https://pcdn.lyricalsoul.io/**"), new URL("https://*.lyricalsoul.io/**")],
  },
})
