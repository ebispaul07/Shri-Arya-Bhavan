import React from 'react';
import { ShieldCheck, Heart, Leaf, Clock } from 'lucide-react';

const Feature = ({ Title, Desc, Icon: IconComponent }) => (
  <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
    <div style={{ 
      backgroundColor: 'rgba(212, 163, 115, 0.1)', 
      padding: '1rem', 
      borderRadius: '12px', 
      color: 'var(--secondary)',
      height: 'fit-content'
    }}>
      <IconComponent size={24} />
    </div>
    <div>
      <h4 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--primary)' }}>{Title}</h4>
      <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: '1.6' }}>{Desc}</p>
    </div>
  </div>
);

const About = () => {
  return (
    <section id="experience" className="section-padding" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div>
            <span style={{ color: 'var(--secondary)', fontWeight: '600', letterSpacing: '0.15rem', display: 'block', marginBottom: '1rem' }}>
              OUR PHILOSOPHY
            </span>
            <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '2rem' }}>A Tradition of Purity in Every Plate</h2>
            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.8' }}>
              At Shri Arya Bhavan, we believe that food is more than just sustenance; it's a bridge to our heritage. For decades, we have maintained the highest standards of vegetarian cuisine, ensuring that every spice is authentic and every ingredient is fresh.
            </p>
            <div style={{ 
              backgroundColor: 'var(--white)', 
              padding: '2rem', 
              borderRadius: '12px', 
              borderLeft: '4px solid var(--secondary)',
              boxShadow: '0 5px 20px rgba(0,0,0,0.03)'
            }}>
              <p style={{ fontStyle: 'italic', color: 'var(--primary)', fontWeight: '500' }}>
                "Our kitchen follow strict Satvic principles, ensuring a meal that nourishes both the body and the soul."
              </p>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
            <Feature 
              Icon={Leaf}
              Title="100% Pure Vegetarian"
              Desc="We are a dedicated pure veg establishment with zero cross-contamination, serving the finest greens and grains."
            />
            <Feature 
              Icon={ShieldCheck}
              Title="Hygiene First"
              Desc="Our state-of-the-art kitchen adheres to rigorous safety and cleanliness protocols at every step."
            />
            <Feature 
              Icon={Heart}
              Title="Traditional Recipes"
              Desc="Recipes handed down through generations, preserved to keep the original soul of South Indian cooking alive."
            />
            <Feature 
              Icon={Clock}
              Title="Freshly Prepared"
              Desc="No preservatives, no frozen bases. Every dish is prepared fresh upon your order for maximum vitality."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
