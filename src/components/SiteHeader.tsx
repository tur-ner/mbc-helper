type SiteHeaderProps = {
  homeHref: string
  moviesHref: string
  voteHref: string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function SiteHeader({ homeHref, moviesHref, voteHref, onNavigate }: SiteHeaderProps) {
  return (
    <nav class="site-header" aria-label="Main navigation">
      <a class="nav-button" href={homeHref} onClick={(event) => onNavigate(event, homeHref)}>HOME</a>
      <a class="nav-button" href={moviesHref} onClick={(event) => onNavigate(event, moviesHref)}>MOVIES</a>
      <a class="nav-button" href={voteHref} onClick={(event) => onNavigate(event, voteHref)}>VOTE</a>
    </nav>
  )
}
