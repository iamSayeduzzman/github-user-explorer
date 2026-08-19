import { Link, useParams } from 'react-router-dom';
import ProfileHeader from './components/ProfileHeader.jsx';
import ProfileHeaderSkeleton from './components/ProfileHeaderSkeleton.jsx';
import RepoList from './components/RepoList.jsx';
import ErrorMessage from '@/common/components/ErrorMessage.jsx';
import { useUserProfile } from './hooks/useUserProfile.js';
import './ProfilePage.scss';

function ProfilePage() {
  const { username } = useParams();
  const { data: user, isLoading, isError, error, refetch } = useUserProfile(username);

  return (
    <div className="profile-page">
      <Link to="/" className="profile-page__back">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M7.78 12.53a.75.75 0 0 1-1.06 0L2.47 8.28a.75.75 0 0 1 0-1.06l4.25-4.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L4.81 7h7.44a.75.75 0 0 1 0 1.5H4.81l2.97 2.97a.75.75 0 0 1 0 1.06Z" />
        </svg>
        Back to search
      </Link>

      {isLoading && <ProfileHeaderSkeleton />}

      {isError && error?.response?.status === 404 && (
        <ErrorMessage
          title={`No user found for "${username}"`}
          message="This GitHub account doesn't exist or may have been renamed."
        />
      )}

      {isError && error?.response?.status !== 404 && (
        <ErrorMessage
          title="Couldn't load this profile"
          message={
            error?.response?.status === 403
              ? 'GitHub API rate limit reached. Please wait a bit and try again.'
              : 'There was a problem reaching the GitHub API.'
          }
          onRetry={refetch}
        />
      )}

      {user && (
        <>
          <ProfileHeader user={user} />
          <RepoList username={username} />
        </>
      )}
    </div>
  );
}

export default ProfilePage;
