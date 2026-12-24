import { getNowPlaying } from '../lib/server/lastfm'
import { toPostItem, toProjectItem } from '../lib/server/lists'
import { site } from '../lib/server/site'

function age(birth: string) {
  const [now, dob] = [new Date(), new Date(birth)]
  const hadBirthday = now.getMonth() > dob.getUTCMonth() || (now.getMonth() === dob.getUTCMonth() && now.getDate() >= dob.getUTCDate())
  return now.getFullYear() - dob.getUTCFullYear() - (hadBirthday ? 0 : 1)
}

export const load = async () => ({
  age: age('2006-08-01'),
  track: await getNowPlaying(),
  projects: site().projects.filter((p) => p.featured).slice(0, 4).map(toProjectItem),
  posts: site().posts.slice(0, 2).map(toPostItem),
})
