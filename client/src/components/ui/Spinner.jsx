const SIZES = {
  xs: 'w-3.5 h-3.5 border',
  sm: 'w-4 h-4 border',
  md: 'w-6 h-6 border-2',
  lg: 'w-8 h-8 border-2',
};

export const Spinner = ({ size = 'md', className = '' }) => (
  <span
    role="status"
    className={`inline-block rounded-full border-surface-border border-t-accent animate-spin ${SIZES[size]} ${className}`}
  />
);
