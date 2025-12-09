import './LoadingSpinner.css'

const LoadingSpinner = () => (
  <div className="spinner" role="status" aria-label="loading">
    <div className="spinner-circle" />
    <p>Loading...</p>
  </div>
)

export default LoadingSpinner

