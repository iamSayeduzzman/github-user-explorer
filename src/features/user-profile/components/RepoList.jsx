import RepoCard from './RepoCard.jsx';
import RepoListSkeleton from './RepoListSkeleton.jsx';
import ErrorMessage from '@/common/components/ErrorMessage.jsx';
import { useUserRepos } from '../hooks/useUserRepos.js';
import './RepoList.scss';

function RepoList({ username }) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useUserRepos(username);

  if (isLoading) {
    return (
      <section className="repo-section" aria-label="Repositories">
        <h2 className="repo-section__title">Repositories</h2>
        <div className="repo-section__panel">
          <RepoListSkeleton />
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="repo-section" aria-label="Repositories">
        <h2 className="repo-section__title">Repositories</h2>
        <ErrorMessage
          title="Couldn't load repositories"
          message={
            error?.response?.status === 403
              ? 'GitHub API rate limit reached. Please wait a bit and try again.'
              : 'There was a problem reaching the GitHub API.'
          }
          onRetry={refetch}
        />
      </section>
    );
  }

  const repos = data.pages.flat();

  return (
    <section className="repo-section" aria-label="Repositories">
      <h2 className="repo-section__title">Repositories ({repos.length}{hasNextPage ? '+' : ''})</h2>

      {repos.length === 0 ? (
        <div className="repo-section__panel">
          <p className="repo-section__empty">This user doesn&apos;t have any public repositories yet.</p>
        </div>
      ) : (
        <div className="repo-section__panel">
          <ul className="repo-list">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </ul>
        </div>
      )}

      {hasNextPage && (
        <button
          type="button"
          className="repo-section__load-more"
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading…' : 'Load more repositories'}
        </button>
      )}
    </section>
  );
}

export default RepoList;
