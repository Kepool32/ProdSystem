import { useRef } from 'react';
import { useProductStore } from '@/store/productStore';
import { useInput } from '@/hooks/useInput';
import { useNoCopy } from '@/hooks/useNoCopy';
import './ProductForm.css';

const ProductForm = () => {
  const { value: productName, onChange, reset, error: inputError } = useInput({
    initialValue: '',
    validate: (value) => value.trim().length > 0,
  });
  const { addProduct, loading, error } = useProductStore();
  const cardRef = useRef<HTMLDivElement>(null);
  useNoCopy(cardRef);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) return;

    await addProduct(productName.trim());
    reset();
  };

  return (
    <div className="card" ref={cardRef}>
      <h2>Добавить продукт</h2>
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <input
            type="text"
            value={productName}
            onChange={onChange}
            placeholder="Название продукта"
            className="form-input"
            disabled={loading}
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading || !productName.trim()}
        >
          {loading ? (
            <>
              <span>Добавление...</span>
              <span className="spin">⏳</span>
            </>
          ) : (
            <>
              <span>Добавить</span>
              <span>➕</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
