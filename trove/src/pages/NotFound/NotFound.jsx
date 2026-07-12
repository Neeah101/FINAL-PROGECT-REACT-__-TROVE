import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 0' }}>
      <span className="eyebrow">404</span>
      <h1>This stall doesn&apos;t exist.</h1>
      <p>
        <Link to="/">Back to Home</Link>
      </p>
    </div>
  );
}

export default NotFound;
