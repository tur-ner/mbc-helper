type SiteHeaderProps = {
  homeHref: string
  moviesHref: string
  actorsHref: string
  directorsHref: string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function SiteHeader({ homeHref, moviesHref, actorsHref, directorsHref, onNavigate }: SiteHeaderProps) {
  return (
    <nav class="site-header" aria-label="Main navigation">
      <a class="nav-button" href={homeHref} onClick={(event) => onNavigate(event, homeHref)}>HOME</a>
      <a class="nav-button" href={moviesHref} onClick={(event) => onNavigate(event, moviesHref)}>MOVIES</a>
      <a class="nav-button" href={actorsHref} onClick={(event) => onNavigate(event, actorsHref)}>ACTORS</a>
      <a class="nav-button" href={directorsHref} onClick={(event) => onNavigate(event, directorsHref)}>DIRECTORS</a>
    </nav>
  )
}
