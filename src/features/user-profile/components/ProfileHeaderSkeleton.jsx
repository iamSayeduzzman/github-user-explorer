import Skeleton from '@/common/components/Skeleton.jsx';
import './ProfileHeader.scss';

function ProfileHeaderSkeleton() {
  return (
    <section className="profile-header" aria-hidden="true">
      <Skeleton width="120px" height="120px" radius="999px" />
      <div className="profile-header__body">
        <Skeleton width="220px" height="28px" />
        <div style={{ marginTop: 8 }}>
          <Skeleton width="140px" height="18px" />
        </div>
        <div style={{ marginTop: 16 }}>
          <Skeleton width="90%" height="16px" />
        </div>
        <div style={{ marginTop: 20, display: 'flex', gap: 24 }}>
          <Skeleton width="60px" height="32px" />
          <Skeleton width="60px" height="32px" />
          <Skeleton width="60px" height="32px" />
        </div>
      </div>
    </section>
  );
}

export default ProfileHeaderSkeleton;
