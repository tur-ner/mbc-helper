import type { Person } from '../types'

type PeopleIndexPageProps = {
  title: string
  role: 'actor' | 'director'
  people: Person[]
  movieCounts: Record<string, number>
  personHref: (role: 'actor' | 'director', name: string) => string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function PeopleIndexPage({ title, role, people, movieCounts, personHref, onNavigate }: PeopleIndexPageProps) {
  const sortedPeople = [...people].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <main class="people-index-page">
      <h1>{title}</h1>
      <ul class="people-index-list">
        {sortedPeople.map((person) => {
          const path = personHref(role, person.name)
          return (
            <li key={person.name}>
              <a href={path} onClick={(event) => onNavigate(event, path)}>
                {person.profile_picture_url && <img src={person.profile_picture_url} alt="" loading="lazy" />}
                <span>{person.name}</span>
                <small class="person-movie-count">
                  ({movieCounts[person.name] ?? 0} {(movieCounts[person.name] ?? 0) === 1 ? 'movie' : 'movies'})
                </small>
              </a>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
