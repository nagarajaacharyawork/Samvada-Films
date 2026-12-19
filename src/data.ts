export type Tag = 'Ramayana' | 'Toxic' | 'Kannada films' | 'Celebrations'
export type Poster = { src: string; tag: Tag; title: string; note: string }
const p = (file: string, tag: Tag, title: string, note: string): Poster => ({ src: `/posters/${file}.webp`, tag, title, note })

export const thumb = (p: Poster) => p.src.replace('/posters/', '/posters/thumb/')

// Files live in public/posters/ (full size) and public/posters/thumb/ (480px, same file name). Order matters: other components pick posters by index.
export const posters: Poster[] = [
  p('ramayana-01', 'Ramayana', 'Ramayana', '₹1000 Cr worldwide, Ravana'),
  p('ramayana-02', 'Ramayana', 'Ramayana', '₹1000 Cr worldwide, Sita'),
  p('ramayana-03', 'Ramayana', 'Ramayana', '₹1000 Cr worldwide, Rama'),
  p('ramayana-04', 'Ramayana', 'Ramayana', 'The epic that conquered the box office'),
  p('ramayana-05', 'Ramayana', 'Ramayana', 'In cinemas from today'),
  p('ramayana-06', 'Ramayana', 'Ramayana', 'Release date poster'),
  p('ramayana-07', 'Ramayana', 'Ramayana', 'In cinemas from tomorrow'),
  p('ramayana-08', 'Ramayana', 'Ramayana', 'Countdown: 2 days to go'),
  p('ramayana-09', 'Ramayana', 'Ramayana', 'Character poster'),
  p('ramayana-10', 'Ramayana', 'Ramayana', 'Countdown: 3 days to go'),
  p('ramayana-11', 'Ramayana', 'Ramayana', 'Countdown: 8 days to go'),
  p('ramayana-12', 'Ramayana', 'Ramayana', 'Countdown: 9 days to go'),
  p('ramayana-13', 'Ramayana', 'Ramayana', 'Countdown: 10 days to go'),
  p('ramayana-14', 'Ramayana', 'Ramayana', 'Bookings now open'),
  p('ramayana-15', 'Ramayana', 'Ramayana', 'Ravana character poster'),
  p('toxic-01', 'Toxic', 'Toxic', 'Countdown: 29 days to go'),
  p('toxic-02', 'Toxic', 'Toxic', 'Countdown: 30 days to go'),
  p('toxic-03', 'Toxic', 'Toxic', 'Countdown: 41 days to go'),
  p('toxic-04', 'Toxic', 'Toxic', 'Countdown: 42 days to go'),
  p('kannada-01', 'Kannada films', 'Premada Ooralli', 'Why it became a blockbuster'),
  p('kannada-02', 'Kannada films', 'Premada Ooralli', '1.5 lakh+ reels'),
  p('celebrations-01', 'Celebrations', 'Birthday wishes', 'Prithviraj Sukumaran'),
  p('celebrations-02', 'Celebrations', 'NP51', 'Nivin Pauly birthday'),
  p('celebrations-03', 'Celebrations', 'Anniversary', '1 year celebration'),
]

export const nav = [['Work', '#work'], ['Services', '#services'], ['Why us', '#why'], ['Contact', '#contact']]

export type Service = { t: string; d: string; items: string[]; imgs: number[] }
export const services: Service[] = [
  { t: 'Film promotions', d: 'Release plans that keep a film visible, from the first look to the box office milestone.', items: ['Title reveals', 'First looks', 'Milestone posters'], imgs: [5, 0, 3] },
  { t: 'Marketing', d: 'Campaign calendars and platform-ready creatives for Instagram, YouTube and outdoor.', items: ['Campaign calendar', 'Social strategy', 'Festival greetings'], imgs: [19, 20, 2] },
  { t: 'Editing', d: 'Trailer cuts, teasers and reels paced to hold attention from the first second.', items: ['Trailers', 'Teasers', 'Reels'], imgs: [14, 17, 10] },
  { t: 'Design', d: 'Posters, banners and key art, including daily countdowns delivered on a tight schedule.', items: ['Key art', 'Countdowns', 'Banners'], imgs: [12, 11, 10] },
  { t: 'Digital branding', d: 'Handles, highlights and visual systems that make a film instantly recognisable.', items: ['Page identity', 'Highlights', 'Style guides'], imgs: [21, 22, 23] },
]
