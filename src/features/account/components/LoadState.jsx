// Loading text or error with "Try again", or else the page part itself:
// <LoadState query={query}>{(data) => ...}</LoadState>
export default function LoadState({ query, children }) {
  if (query.data) return children(query.data);
  if (query.isError) {
    return (
      <div className="trips-empty" role="alert">
        <h3>This could not be loaded</h3>
        <p>{query.error.message}</p>
        <button
          type="button"
          className="btn btn-primary"
          disabled={query.isFetching}
          onClick={() => query.refetch()}
        >
          Try again
        </button>
      </div>
    );
  }
  return <div className="page-loading">Loading...</div>;
}
