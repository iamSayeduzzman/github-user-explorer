import { getLanguageColor } from '../languageColors.js';
import './RepoCard.scss';

function formatUpdatedDate(isoDate) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function RepoCard({ repo }) {
  const {
    name,
    description,
    stargazers_count: stars,
    forks_count: forks,
    language,
    updated_at: updatedAt,
    html_url: htmlUrl,
  } = repo;

  return (
    <li className="repo-card">
      <div className="repo-card__main">
        <a
          href={htmlUrl}
          target="_blank"
          rel="noreferrer"
          className="repo-card__name"
        >
          {name}
        </a>
        {description && <p className="repo-card__description">{description}</p>}

        <div className="repo-card__meta">
          {language && (
            <span className="repo-card__meta-item">
              <span
                className="repo-card__lang-dot"
                style={{ backgroundColor: getLanguageColor(language) }}
                aria-hidden="true"
              />
              {language}
            </span>
          )}

          <span className="repo-card__meta-item">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
            </svg>
            {stars.toLocaleString()}
          </span>

          <span className="repo-card__meta-item">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
            </svg>
            {forks.toLocaleString()}
          </span>

          <span className="repo-card__meta-item repo-card__updated">
            Updated {formatUpdatedDate(updatedAt)}
          </span>
        </div>
      </div>

      <a
        href={htmlUrl}
        target="_blank"
        rel="noreferrer"
        className="repo-card__link-icon"
        aria-label={`Open ${name} on GitHub`}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M3.75 2h3.5a.75.75 0 0 1 0 1.5h-3.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-3.5a.75.75 0 0 1 1.5 0v3.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5C2 2.784 2.784 2 3.75 2Zm6.854-1h4.146a.25.25 0 0 1 .25.25v4.146a.25.25 0 0 1-.427.177L13.03 4.03 9.28 7.78a.751.751 0 0 1-1.062-1.06l3.75-3.75-1.543-1.543A.25.25 0 0 1 10.604 1Z" />
        </svg>
      </a>
    </li>
  );
}

export default RepoCard;
