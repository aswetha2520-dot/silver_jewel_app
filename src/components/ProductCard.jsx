import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    // Optional: Add a subtle toast or visual confirmation
  };

  return (
    <div className="product-card fade-in">
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-card-image-wrap">
          <img src={product.image} alt={product.name} loading="lazy" />
          <div className="quick-actions">
            <button className="btn btn-primary add-to-cart-quick" onClick={handleAddToCart}>
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>
        </div>
      </Link>
      <div className="product-card-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <div className="product-rating">
          <Star className="star-icon" size={14} fill="#fbbf24" color="#fbbf24" />
          <span>{product.rating}</span>
        </div>
        <div className="product-price">${product.price.toFixed(2)}</div>
      </div>
    </div>
  );
};

export default ProductCard;
