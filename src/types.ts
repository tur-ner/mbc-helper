export type Person = {
  name: string
  profile_picture_url: string | null
  letterboxd_url: string | null
}

export type Movie = {
  title: string
  link: string
  director: string[]
  top_actors: string[]
  actors: string[]
  is_foreign_language: boolean
  language: string[]
  length_minutes: number | null
  composer: string[] | null
  letterboxd_average_rating: number | null
  release_date: string
  picker: string
  cover_image: string
  hero_image: string
  soundtrack_song_youtube_search: string
}
