import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const ReviewCard = ({ name, location, comment, rating, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    style={{
      backgroundColor: 'var(--white)',
      padding: '2.5rem',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      position: 'relative'
    }}
  >
    <div style={{ display: 'flex', gap: '0.3rem' }}>
      {[...Array(rating)].map((_, i) => (
        <Star key={i} size={18} fill="var(--secondary)" color="var(--secondary)" />
      ))}
    </div>
    <p style={{ color: 'var(--text-light)', fontStyle: 'italic', lineHeight: '1.8', fontSize: '1.05rem' }}>
      "{comment}"
    </p>
    <div>
      <h4 style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.2rem' }}>{name}</h4>
      <span style={{ color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: '600' }}>{location}</span>
    </div>
  </motion.div>
);

const Reviews = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Bangalore",
      comment: "The Ghee Sambar Idly here is simply divine. It's the most authentic South Indian taste I've found in years. The atmosphere is premium and peaceful.",
      rating: 5
    },
    {
      name: "Priyanka Sharma",
      location: "Mumbai",
      comment: "A must-visit for vegetarian lovers. The Arya Bhavan Meals are a grandiose feast. Everything is cooked to perfection and served with such grace.",
      rating: 5
    },
    {
      name: "David Miller",
      location: "International Traveler",
      comment: "As someone new to Indian cuisine, this was the perfect introduction. The staff helped me choose, and the Masala Dosa was incredibly crispy and flavorful.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="section-padding" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--secondary)', fontWeight: '600', letterSpacing: '0.15rem', display: 'block', marginBottom: '1rem' }}>
            TESTIMONIALS
          </span>
          <h2 style={{ fontSize: '3.2rem', color: 'var(--primary)', marginBottom: '1rem' }}>Guest Experiences</h2>
          <p style={{ color: 'var(--text-light)', maxWidth: '700px', margin: '0 auto' }}>
            Don't just take our word for it. Hear what our valued guests have to say about their dining experience at Arya Bhavan.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
          {testimonials.map((review, idx) => (
            <ReviewCard key={idx} {...review} delay={idx * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
