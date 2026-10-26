export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      pixalean<i className="wordmark__px" aria-hidden="true" />
    </span>
  );
}
