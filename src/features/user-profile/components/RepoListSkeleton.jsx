import Skeleton from '@/common/components/Skeleton.jsx';
import './RepoList.scss';

function RepoListSkeleton({ count = 5 }) {
  return (
    <ul className="repo-list" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <li className="repo-card" key={i}>
          <div className="repo-card__main">
            <Skeleton width="180px" height="18px" />
            <div style={{ marginTop: 8 }}>
              <Skeleton width="70%" height="14px" />
            </div>
            <div style={{ marginTop: 10, display: 'flex', gap: 16 }}>
              <Skeleton width="60px" height="12px" />
              <Skeleton width="40px" height="12px" />
              <Skeleton width="40px" height="12px" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default RepoListSkeleton;
