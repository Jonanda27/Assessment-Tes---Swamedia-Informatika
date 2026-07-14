import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div className="product-card glass-panel" onClick={() => navigate(`/products/${product.id}`, { state: { product } })}>
      {product.thumbnail ? (
        <div className="product-image">
          <span className="category-badge">{product.category}</span>
          <img src={product.thumbnail} alt={product.title} loading="lazy" />
        </div>
      ) : (
        <div className="product-image-placeholder">No Image</div>
      )}
      <div className="product-info">
        <div className="product-meta">
          <span className="product-brand">{product.brand || 'No Brand'}</span>
          <span className="product-rating">★ {product.rating}</span>
        </div>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price}</p>
        <div className="product-footer">
          <span className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {product.stock > 0 ? `Stock: ${product.stock}` : 'Out of Stock'}
          </span>
          <button 
            className="btn btn-primary view-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/products/${product.id}`, { state: { product } });
            }}
          >
            Detail
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
