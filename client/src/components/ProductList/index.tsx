import { useRef, useState, useEffect } from 'react';
import { useProductStore } from '@/store/productStore';
import { useNoCopy } from '@/hooks/useNoCopy';
import { useDebounce } from '@/hooks/useDebounce';
import { useInput } from '@/hooks/useInput';
import { SkeletonProductCard } from '@/components/Skeleton';
import ConfirmModal from '@/components/ConfirmModal';
import './ProductList.css';

const ProductList = () => {
  const { products, deleteProduct, loading, fetchProducts } = useProductStore();
  const cardRef = useRef<HTMLDivElement>(null);
  useNoCopy(cardRef);
  const searchInput = useInput('');
  const debouncedSearch = useDebounce(searchInput.value, 500);
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    productId: number | null;
    productName: string;
  }>({ isOpen: false, productId: null, productName: '' });

  useEffect(() => {
    const searchValue = debouncedSearch.trim() || undefined;
    fetchProducts(searchValue);
  }, [debouncedSearch, fetchProducts]);

  const handleDeleteClick = (id: number, name: string) => {
    setConfirmState({ isOpen: true, productId: id, productName: name });
  };

  const handleConfirmDelete = async () => {
    if (confirmState.productId !== null) {
      await deleteProduct(confirmState.productId);
      setConfirmState({ isOpen: false, productId: null, productName: '' });
    }
  };

  const handleCancelDelete = () => {
    setConfirmState({ isOpen: false, productId: null, productName: '' });
  };

  if (loading && products.length === 0) {
    return (
      <div className="card" ref={cardRef}>
        <h2>Продукты</h2>
        <div className="product-list">
          {[...Array(6)].map((_, i) => (
            <SkeletonProductCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0 && !loading) {
    return (
      <div className="card" ref={cardRef}>
        <h2>Продукты</h2>
        <div className="product-search-container">
          <div className="product-search">
            <span className="product-search-icon">🔍</span>
            <input
              type="text"
              className="product-search-input"
              placeholder="Поиск продуктов..."
              {...searchInput}
            />
            {searchInput.value && (
              <button
                className="product-search-clear"
                onClick={() => searchInput.setValue('')}
                type="button"
              >
                ×
              </button>
            )}
          </div>
        </div>
        <div className="empty-state">
          {searchInput.value ? 'Продукты не найдены' : 'Нет продуктов'}
        </div>
      </div>
    );
  }

  return (
    <div className="card" ref={cardRef}>
      <h2>Продукты ({products.length})</h2>
      <div className="product-search-container">
        <div className="product-search">
          <span className="product-search-icon">🔍</span>
          <input
            type="text"
            className="product-search-input"
            placeholder="Поиск продуктов..."
            {...searchInput}
          />
          {searchInput.value && (
            <button
              className="product-search-clear"
              onClick={() => searchInput.setValue('')}
              type="button"
            >
              ×
            </button>
          )}
        </div>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-item">
            <div className="product-main">
              <span className="product-name">{product.name}</span>
              <button
                onClick={() => handleDeleteClick(product.id, product.name)}
                className="btn btn-danger btn-sm"
                disabled={loading}
              >
                <span>Удалить</span>
                <span>🗑️</span>
              </button>
            </div>
            <div className="product-box-info">
              <span className="product-box-label">📦</span>
              <span className="product-box-name">{product.box?.name || 'N/A'}</span>
            </div>
          </div>
        ))}
      </div>
      <ConfirmModal
        isOpen={confirmState.isOpen}
        title="Удаление продукта"
        message={`Вы уверены, что хотите удалить продукт "${confirmState.productName}"? Это действие нельзя отменить.`}
        confirmText="Удалить"
        cancelText="Отмена"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        type="danger"
      />
    </div>
  );
};

export default ProductList;
