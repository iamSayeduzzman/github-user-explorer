import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './components/SearchBar.jsx';
import Spinner from '@/common/components/Spinner.jsx';
import ErrorMessage from '@/common/components/ErrorMessage.jsx';
import { useUserProfile } from '@/features/user-profile/hooks/useUserProfile.js';
import './SearchPage.scss';

function SearchPage() {
  const navigate = useNavigate();
  const [submittedUsername, setSubmittedUsername] = useState(null);

  // Reuses the same query key/cache as the profile page, so once this
  // succeeds and we navigate, the profile page renders instantly from
  // cache instead of firing a second request.
  const { data, isFetching, isError, error, refetch } = useUserProfile(submittedUsername);

  useEffect(() => {
    if (data && submittedUsername) {
      navigate(`/user/${submittedUsername}`);
    }
  }, [data, submittedUsername, navigate]);

  function handleSearch(username) {
    if (username === submittedUsername) {
      refetch();
    } else {
      setSubmittedUsername(username);
    }
  }

  const isNotFound = isError && error?.response?.status === 404;
  const isOtherError = isError && !isNotFound;

  return (
    <div className="search-page">
      <div className="search-page__intro">
        <h1>Find a GitHub user</h1>
        <p>Search by username to view their public profile and repositories.</p>
      </div>

      <SearchBar onSearch={handleSearch} isSearching={isFetching} />

      <div className="search-page__status" aria-live="polite">
        {isFetching && <Spinner label={`Looking up ${submittedUsername}…`} />}

        {isNotFound && (
          <ErrorMessage
            title={`No user found for "${submittedUsername}"`}
            message="Double-check the username and try again."
          />
        )}

        {isOtherError && (
          <ErrorMessage
            title="Couldn't complete the search"
            message={
              error?.response?.status === 403
                ? 'GitHub API rate limit reached. Please wait a bit and try again.'
                : 'There was a problem reaching the GitHub API. Please try again.'
            }
            onRetry={refetch}
          />
        )}
      </div>
    </div>
  );
}

export default SearchPage;
