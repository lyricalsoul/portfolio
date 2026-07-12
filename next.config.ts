import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  output: "standalone",
  images: {
    remotePatterns: [new URL("https://lastfm.freetls.fastly.net/**")],
  },
})
