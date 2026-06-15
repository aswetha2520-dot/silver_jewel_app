import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
import './Products.css';

const Products = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];

  const filteredProducts = filter === 'All' 
    ? productsData 
    : productsData.filter(product => product.category === filter);

  return (
    <div className="products-page">
      <div className="products-header fade-in">
        <div className="container">
          <h1>Our Silver Collection</h1>
          <p>Explore our premium range of 925 sterling silver jewelry.</p>
        </div>
      </div>

      <div className="container products-content fade-in">
        {/* Filters */}
        <div className="filters-container">
          {categories.map(category => (
            <button 
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
