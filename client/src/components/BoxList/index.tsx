import { useRef, useState } from 'react';
import { useProductStore } from '@/store/productStore';
import { useNoCopy } from '@/hooks/useNoCopy';
import { SkeletonCard } from '@/components/Skeleton';
import ConfirmModal from '@/components/ConfirmModal';
import './BoxList.css';

const BoxList = () => {
  const { boxes, deleteBox, loading } = useProductStore();
  const cardRef = useRef<HTMLDivElement>(null);
  useNoCopy(cardRef);
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    boxId: number | null;
  }>({ isOpen: false, boxId: null });

  const handleDeleteClick = (id: number) => {
    setConfirmState({ isOpen: true, boxId: id });
  };

  const handleConfirmDelete = async () => {
    if (confirmState.boxId !== null) {
      await deleteBox(confirmState.boxId);
      setConfirmState({ isOpen: false, boxId: null });
    }
  };

  const handleCancelDelete = () => {
    setConfirmState({ isOpen: false, boxId: null });
  };

  if (loading && boxes.length === 0) {
    return (
      <div className="card" ref={cardRef}>
        <h2>Коробки</h2>
        <div className="box-list">
          {[...Array(3)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (boxes.length === 0) {
    return (
      <div className="card" ref={cardRef}>
        <h2>Коробки</h2>
        <div className="empty-state">Нет коробок</div>
      </div>
    );
  }

  return (
    <div className="card" ref={cardRef}>
      <h2>Коробки ({boxes.length})</h2>
      <div className="box-list">
        {boxes.map((box) => (
          <div key={box.id} className="box-item">
            <div className="box-header">
              <h3 className="box-name">{box.name}</h3>
              <span className="box-count">
                {box.products?.length || 0} / 5
              </span>
            </div>
            {box.products && box.products.length > 0 && (
              <div className="box-products">
                {box.products.map((product) => (
                  <span key={product.id} className="box-product-tag" title={product.name}>
                    {product.name}
                  </span>
                ))}
              </div>
            )}
            <div className="box-actions">
              <button
                onClick={() => handleDeleteClick(box.id)}
                className="btn btn-danger btn-sm"
                disabled={loading}
              >
                <span>Удалить коробку</span>
                <span>🗑️</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      <ConfirmModal
        isOpen={confirmState.isOpen}
        title="Удаление коробки"
        message="Вы уверены, что хотите удалить эту коробку со всеми продуктами? Это действие нельзя отменить."
        confirmText="Удалить"
        cancelText="Отмена"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        type="danger"
      />
    </div>
  );
};

export default BoxList;
