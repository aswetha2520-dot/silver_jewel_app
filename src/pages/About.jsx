import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero fade-in">
        <div className="container">
          <h1>Our Story</h1>
          <p>Crafting timeless elegance since 1998.</p>
        </div>
      </section>

      <div className="container about-content fade-in">
        {/* Mission & Vision */}
        <section className="mission-vision-section">
          <div className="text-content">
            <h2>Our Mission & Vision</h2>
            <p>At Silver Spark, our mission is to provide exceptionally crafted, high-quality 925 sterling silver jewelry that empowers individuals to express their unique style.</p>
            <p>We envision a world where luxury doesn't have to come with an exorbitant price tag. Every piece we create is ethically sourced, meticulously designed, and passed through rigorous quality checks.</p>
          </div>
          <div className="image-content">
            <img src="/images/crafting.png" alt="Jewelry Crafting" />
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>Meet The Creators</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-img wrapper-img">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400" alt="Elena Rostova" />
              </div>
              <h3>Elena Rostova</h3>
              <p>Lead Designer</p>
            </div>
            <div className="team-member">
              <div className="member-img wrapper-img">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" alt="Marcus Chen" />
              </div>
              <h3>Marcus Chen</h3>
              <p>Master Silversmith</p>
            </div>
            <div className="team-member">
              <div className="member-img wrapper-img">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" alt="Sarah Jenkins" />
              </div>
              <h3>Sarah Jenkins</h3>
              <p>Quality Assurance</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
