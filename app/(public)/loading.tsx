export default function PublicLoading() {
  return (
    <div className="container-page py-16" aria-busy="true" aria-label="Loading page">
      <div className="h-3 w-28 animate-pulse rounded bg-muted" />
      <div className="mt-6 h-10 w-full max-w-xl animate-pulse rounded bg-muted" />
      <div className="mt-4 h-4 w-full max-w-lg animate-pulse rounded bg-muted" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-40 animate-pulse rounded-2xl border border-border bg-muted/60"
          />
        ))}
      </div>
    </div>
  );
}
