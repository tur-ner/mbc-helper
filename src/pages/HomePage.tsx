import { useEffect, useState } from 'preact/hooks'

const calendarEvent = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Movie Club//Calendar Event//EN',
  'BEGIN:VEVENT',
  'UID:movie-club-20261212@mbc-helper',
  'DTSTAMP:20261201T000000Z',
  'DTSTART:20261212T160000',
  'DTEND:20261212T200000',
  'SUMMARY:Movie 📕 Club',
  "LOCATION:Turner's Apartment",
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n')
const calendarHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(calendarEvent)}`

const heroGifs = [
  'https://media1.tenor.com/m/gRWbXNxdVR4AAAAd/eleanor-arroway-jodie-foster.gif',
  'https://media1.tenor.com/m/KGD265Y9xDEAAAAd/portrait-of-a-lady-on-fire-bonfire.gif',
  'https://media1.tenor.com/m/u62ohvPI04cAAAAd/mishima-yukio-mishima.gif',
  'https://media1.tenor.com/m/mmROVrPh2scAAAAd/tremors-fred-ward.gif',
  'https://media1.tenor.com/m/x9u7AE8R538AAAAd/hustle-watch.gif',
  'https://media1.tenor.com/m/GzfSMDG0SUwAAAAd/mentalwards.gif',
  'https://media1.tenor.com/m/1TuaJ9WwZj0AAAAd/forest-whitaker-ghost-dog.gif',
  'https://media1.tenor.com/m/M4XMM_XIvTUAAAAd/girl-go-crazy-possession.gif',
  'https://media1.tenor.com/m/B0THYoFd3tMAAAAd/ikiru-akira-kurosawa.gif',
  'https://media1.tenor.com/m/-cFG0EfFM5wAAAAd/miami-connection-yes.gif',
  'https://media1.tenor.com/m/28A047uPaxAAAAAC/barry-lyndon-smoke.gif',
  'https://media1.tenor.com/m/jn-oCDaEUdEAAAAd/arnold-schwarzenegger.gif',
  'https://media1.tenor.com/m/VseP7QfWeiEAAAAC/%D1%81%D1%82%D0%B0%D0%BB%D0%BA%D0%B5%D1%80-stalker.gif',
]

type HomePageProps = {
  moviesHref: string
  voteHref: string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function HomePage({ moviesHref, voteHref, onNavigate }: HomePageProps) {
  const [heroGif] = useState(() => heroGifs[Math.floor(Math.random() * heroGifs.length)])
  const [now, setNow] = useState(Date.now)
  const eventTime = new Date(2026, 11, 12, 16, 0, 0).getTime()
  const remaining = Math.max(0, eventTime - now)
  const days = Math.floor(remaining / 86_400_000)
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000)
  const minutes = Math.floor((remaining % 3_600_000) / 60_000)
  const seconds = Math.floor((remaining % 60_000) / 1_000)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <main class="home-page">
      <img class="home-hero" src={heroGif} alt="Randomly selected Movie Club film GIF" />
      <h1>Movie 📕 Club</h1>
      <p>
        <b>Info</b>
        <br />
        Location: Turner's Apartment
        <br />
        Date: Dec 12th, 2026 @ 4:00pm - 8:00pm
        <br />
        <a class="home-link home-calendar-link" href={calendarHref} download="movie-club.ics">Add to calendar</a>
      </p>
      <p class="home-countdown">
        <b>Countdown:</b>{' '}
        {remaining > 0
          ? `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`
          : 'Movie Club has started!'}
      </p>
      <nav class="home-actions" aria-label="Browse the movie club">
        <a class="home-link" href={moviesHref} onClick={(event) => onNavigate(event, moviesHref)}>Movies</a>
        <a class="home-link" href={voteHref} onClick={(event) => onNavigate(event, voteHref)}>Vote</a>
      </nav>
    </main>
  )
}
