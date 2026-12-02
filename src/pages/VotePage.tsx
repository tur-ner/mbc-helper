type VotePageProps = {
  formUrl: string
}

export function VotePage({ formUrl }: VotePageProps) {
  return (
    <main class="vote-page">
      <iframe
        src={formUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="Movie 📕 Club"
      />
    </main>
  )
}
