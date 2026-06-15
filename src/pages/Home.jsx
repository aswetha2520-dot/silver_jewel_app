import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
import './Home.css';
import { ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';

const Home = () => {
  const [email, setEmail] = useState('');
  // Get 4 featured products
  const featuredProducts = productsData.slice(0, 4);

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed with: ${email}`);
    setEmail('');
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section fade-in">
        <div className="hero-content container">
          <h1>Elegance Cast in Silver</h1>
          <p>Discover our exclusive collection of meticulously crafted 925 sterling silver jewelry. Shine bright for every occasion.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-silver">Shop Now</Link>
            <Link to="/about" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Learn More</Link>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="features-section container fade-in">
        <div className="feature-item">
          <ShieldCheck size={40} className="feature-icon" />
          <h3>Premium Quality</h3>
          <p>Genuine 925 sterling silver</p>
        </div>
        <div className="feature-item">
          <Truck size={40} className="feature-icon" />
          <h3>Free Shipping</h3>
          <p>On orders over $150</p>
        </div>
        <div className="feature-item">
          <Clock size={40} className="feature-icon" />
          <h3>Lifetime Warranty</h3>
          <p>We stand by our craft</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section container fade-in">
        <div className="section-header">
          <h2>Trending Now</h2>
          <Link to="/products" className="view-all-link">View All <ArrowRight size={16} /></Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="special-offer-section fade-in">
        <div className="offer-content container">
          <h2>Summer Sparkle Sale</h2>
          <p>Get up to 30% off on selected silver necklaces and bracelets. Limited time only!</p>
          <Link to="/products" className="btn btn-primary">Claim Offer</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section container fade-in">
        <h2>What Our Clients Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p className="testimonial-text">"Absolutely in love with my solitaire ring. The silver gleams unlike any other piece I own."</p>
            <p className="testimonial-author">- Sarah J.</p>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">"Fast shipping and exquisite packaging. The necklace was exactly as pictured."</p>
            <p className="testimonial-author">- Michael T.</p>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">"The premium quality is evident. I receive compliments every time I wear my silver cuffs."</p>
            <p className="testimonial-author">- Emma L.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section fade-in">
        <div className="newsletter-content container">
          <h2>Join the Silver Circle</h2>
          <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
