import "./loadingIndicator.css";

interface LoadingIndicatorProps {
  isVisible: boolean;
}

export function LoadingIndicator({ isVisible }: LoadingIndicatorProps) {
  return (
    <div
      className={`loadingOverlay ${isVisible ? "" : "loadingOverlayHidden"}`}
      role="status"
      aria-label="Loading"
      aria-hidden={!isVisible}
    >
      <span className="loadingSpinner" aria-hidden="true" />
    </div>
  );
}
