import { useRef } from 'react';
import { useProductStore } from '@/store/productStore';
import { useNoCopy } from '@/hooks/useNoCopy';
import './ReportButton.css';

const ReportButton = () => {
  const { generateReport, loading } = useProductStore();
  const cardRef = useRef<HTMLDivElement>(null);
  useNoCopy(cardRef);

  return (
    <div className="card" ref={cardRef}>
      <div className="report-button-container">
        <button
          onClick={generateReport}
          className="btn btn-report"
          disabled={loading}
        >
          {loading ? 'Генерация...' : 'Сгенерировать JSON отчет'}
        </button>
        <p className="report-hint">
          Отчет будет автоматически скачан в формате JSON
        </p>
      </div>
    </div>
  );
};

export default ReportButton;
