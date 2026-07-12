import './ErrorAlert.css';

function ErrorAlert({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="error-alert" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button className="error-alert__retry" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorAlert;
