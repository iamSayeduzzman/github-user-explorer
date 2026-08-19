import { Link } from 'react-router-dom';
import './NotFoundPage.scss';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <p>This page doesn&apos;t exist.</p>
      <Link to="/" className="not-found-page__link">
        Back to search
      </Link>
    </div>
  );
}

export default NotFoundPage;
