import { useRef } from 'react';
import { useProductStore } from '@/store/productStore';
import { useNoCopy } from '@/hooks/useNoCopy';
import { Skeleton } from '@/components/Skeleton';
import './Statistics.css';

const Statistics = () => {
  const { statistics } = useProductStore();
  const cardRef = useRef<HTMLDivElement>(null);
  useNoCopy(cardRef);

  if (!statistics) {
    return (
      <div className="card" ref={cardRef}>
        <h2>Статистика</h2>
        <div className="statistics-grid">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="stat-item-skeleton">
              <Skeleton width="60%" height="2rem" />
              <Skeleton width="80%" height="1rem" className="skeleton-margin" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card" ref={cardRef}>
      <h2>Статистика</h2>
      <div className="statistics-grid">
        <div className="stat-item">
          <div className="stat-value">{statistics.uniqueProducts}</div>
          <div className="stat-label">Уникальных продуктов</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{statistics.boxes}</div>
          <div className="stat-label">Коробок</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{statistics.currentBoxProducts}</div>
          <div className="stat-label">В текущей коробке</div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
