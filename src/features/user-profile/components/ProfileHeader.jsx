import './ProfileHeader.scss';

function ProfileHeader({ user }) {
  const {
    avatar_url: avatarUrl,
    name,
    login,
    bio,
    location,
    company,
    blog,
    followers,
    following,
    public_repos: publicRepos,
    html_url: htmlUrl,
  } = user;

  const websiteUrl = blog && !/^https?:\/\//i.test(blog) ? `https://${blog}` : blog;

  return (
    <section className="profile-header" aria-label="User profile">
      <img
        className="profile-header__avatar"
        src={avatarUrl}
        alt={`${login}'s avatar`}
        width="120"
        height="120"
        loading="eager"
      />

      <div className="profile-header__body">
        <div className="profile-header__identity">
          <h1 className="profile-header__name">{name || login}</h1>
          <p className="profile-header__login">@{login}</p>
        </div>

        {bio && <p className="profile-header__bio">{bio}</p>}

        <dl className="profile-header__stats">
          <div className="profile-header__stat">
            <dt>Followers</dt>
            <dd>{followers.toLocaleString()}</dd>
          </div>
          <div className="profile-header__stat">
            <dt>Following</dt>
            <dd>{following.toLocaleString()}</dd>
          </div>
          <div className="profile-header__stat">
            <dt>Public repos</dt>
            <dd>{publicRepos.toLocaleString()}</dd>
          </div>
        </dl>

        <ul className="profile-header__meta">
          {company && (
            <li>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25Z" />
              </svg>
              <span>{company}</span>
            </li>
          )}
          {location && (
            <li>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M8 0a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6ZM3.5 6a4.5 4.5 0 1 1 9 0c0 2.658-2.665 6.007-4.5 7.87C6.166 12.006 3.5 8.658 3.5 6ZM8 8.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
              </svg>
              <span>{location}</span>
            </li>
          )}
          {websiteUrl && (
            <li>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95Zm-1.55 9.45a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 1 1-2.83-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95Z" />
              </svg>
              <a href={websiteUrl} target="_blank" rel="noreferrer">
                {blog}
              </a>
            </li>
          )}
        </ul>

        <a href={htmlUrl} target="_blank" rel="noreferrer" className="profile-header__github-link">
          View on GitHub
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d="M3.75 2h3.5a.75.75 0 0 1 0 1.5h-3.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-3.5a.75.75 0 0 1 1.5 0v3.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5C2 2.784 2.784 2 3.75 2Zm6.854-1h4.146a.25.25 0 0 1 .25.25v4.146a.25.25 0 0 1-.427.177L13.03 4.03 9.28 7.78a.751.751 0 0 1-1.062-1.06l3.75-3.75-1.543-1.543A.25.25 0 0 1 10.604 1Z" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default ProfileHeader;
