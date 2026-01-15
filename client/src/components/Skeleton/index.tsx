import './Skeleton.css';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export const Skeleton = ({ width = '100%', height = '1rem', className = '' }: SkeletonProps) => {
  return (
    <div 
      className={`skeleton ${className}`}
      style={{ width, height }}
    />
  );
};

export const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <Skeleton width="60%" height="1.5rem" />
      <Skeleton width="40%" height="1rem" className="skeleton-margin" />
      <Skeleton width="80%" height="1rem" />
    </div>
  );
};

export const SkeletonProductCard = () => {
  return (
    <div className="skeleton-product-card">
      <Skeleton width="70%" height="1rem" />
      <Skeleton width="50%" height="0.875rem" className="skeleton-margin" />
    </div>
  );
};
