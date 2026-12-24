import { getNowPlaying } from '../../../lib/server/lastfm'

export const GET = async () => Response.json(await getNowPlaying())
