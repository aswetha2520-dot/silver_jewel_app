import React, { useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, ArrowLeft, Shield, Truck } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import productsData from '../data/products.json';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const product = productsData.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container product-not-found fade-in">
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Add multiple quantities
    for(let i=0; i<quantity; i++){
      addToCart(product);
    }
    navigate('/cart');
  };

  return (
    <div className="product-details-page container fade-in">
      <Link to="/products" className="back-link">
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="product-details-grid">
        {/* Image Gallery */}
        <div className="product-image-container">
          <img src={product.image} alt={product.name} className="main-product-image" />
        </div>

        {/* Product Info */}
        <div className="product-info-container">
          <div className="p-category">{product.category}</div>
          <h1 className="p-name">{product.name}</h1>
          
          <div className="p-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "#fbbf24" : "none"} color={i < Math.floor(product.rating) ? "#fbbf24" : "#d1d5db"} />
              ))}
            </div>
            <span>{product.rating} / 5.0</span>
          </div>

          <div className="p-price">${product.price.toFixed(2)}</div>
          
          <p className="p-description">{product.description}</p>

          <div className="p-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="btn btn-primary add-to-cart-large" onClick={handleAddToCart}>
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>

          <div className="p-benefits">
            <div className="benefit-item">
              <Shield size={20} />
              <span>Lifetime Warranty</span>
            </div>
            <div className="benefit-item">
              <Truck size={20} />
              <span>Free Shipping over $150</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
