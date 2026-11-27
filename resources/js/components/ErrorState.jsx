import { AlertCircle } from 'lucide-react';

/**
 * Error State Component with retry action
 * @param {Object} props
 * @param {string} props.title - Error title (default: 'Terjadi Kesalahan')
 * @param {string} props.message - Error message
 * @param {Function} props.onRetry - Retry action handler
 * @param {string} props.retryLabel - Retry button label (default: 'Coba Lagi')
 * @param {string} props.className - Additional classes
 */
export default function ErrorState({ 
  title = 'Terjadi Kesalahan',
  message = 'Gagal memuat data. Silakan coba lagi.',
  onRetry,
  retryLabel = 'Coba Lagi',
  className = '' 
}) {
  return (
    <div className={`error-state ${className}`.trim()}>
      <div className="error-state-icon">
        <AlertCircle size={32} aria-hidden="true" />
      </div>
      <div className="error-state-content">
        <div className="error-state-title">{title}</div>
        <div className="error-state-message">{message}</div>
      </div>
      {onRetry && (
        <button 
          className="btn btn-sm" 
          onClick={onRetry}
          style={{ marginLeft: 'auto' }}
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}
