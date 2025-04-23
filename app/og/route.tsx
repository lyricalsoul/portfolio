import { ImageResponse } from 'next/og'

async function loadGoogleFont (font: string, text: string) {
    const url = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`
    const css = await (await fetch(url)).text()
    const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/)

    if (resource) {
        const response = await fetch(resource[1])
        if (response.status == 200) {
            return await response.arrayBuffer()
        }
    }

    throw new Error('failed to load font data')
}

export async function GET(request: Request) {
  let url = new URL(request.url)
  let title = url.searchParams.get('title') || 'the blog'

  return new ImageResponse(
    (
      <div tw="flex flex-col w-full h-full items-center justify-center bg-black text-white" style={{
          fontSize: 100,
          fontFamily: 'Geist',
      }}>
        <div tw="flex flex-col md:flex-row w-full py-12 px-4 md:items-center justify-between p-8">
          <h2 tw="flex flex-col text-4xl font-bold tracking-tight text-left">
            {title.toLowerCase()}
          </h2>
            <h2 tw="flex flex-col text-4xl font-bold tracking-tight text-left">
            <span tw="text-4xl font-bold tracking-tight text-left">
              renan martins
            </span>
            </h2>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
        fonts: [
            {
                name: 'Geist',
                data: await loadGoogleFont('Geist', 'renan\'s blog'),
                style: 'normal',
            },
        ]
    }
  )
}
