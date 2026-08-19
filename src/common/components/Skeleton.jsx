import './Skeleton.scss';

/**
 * Generic shimmering placeholder block. Compose multiple instances to
 * build skeleton layouts (e.g. a profile card or a list of repo rows)
 * that mirror the shape of the real content while it loads.
 */
function Skeleton({ width = '100%', height = '1rem', radius = '6px', className = '' }) {
  return (
    <span
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export default Skeleton;
