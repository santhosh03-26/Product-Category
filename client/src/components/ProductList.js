import React from 'react';
import './ProductList.css';

function ProductList({ products, onDelete, onEdit }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No products found. Add your first product!</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product._id} className="product-card">
          <div className="product-header">
            <h3>{product.name}</h3>
            <span className="category-badge">{product.category}</span>
          </div>
          
          <p className="product-description">{product.description}</p>
          
          <div className="product-details">
            <div className="price">${product.price.toFixed(2)}</div>
            <div className="stock">Stock: {product.stock}</div>
          </div>
          
          {product.tags && product.tags.length > 0 && (
            <div className="tags">
              {product.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          )}
          
          <div className="product-actions">
            <button onClick={() => onEdit(product)} className="btn-edit">
              Edit
            </button>
            <button onClick={() => onDelete(product._id)} className="btn-danger">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
