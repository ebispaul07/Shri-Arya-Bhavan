import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';
import { ShoppingBag } from 'lucide-react';

const Hero = ({ onOrderClick }) => {
  return (
    <section id="home" style={{ 
      position: 'relative', 
      height: '100vh', 
      width: '100%', 
      display: 'flex', 
      alignItems: 'center',
      overflow: 'hidden',
      background: '#000'
    }}>
      {/* Background Image with Overlay */}
      <img src={heroImg} alt="Shri Arya Bhavan Dosa" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: '0.6'
      }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'left' }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ maxWidth: '700px' }}
        >
          {/* Note: "Since Legacy" removed here, now part of Navbar logo area */}
          
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', 
            color: 'var(--white)', 
            marginBottom: '1.5rem',
            fontWeight: '700',
            lineHeight: 1.1
          }}>
            The Art of <span style={{ color: 'var(--secondary)', fontStyle: 'italic' }}>Pure</span><br />
            Vegetarian Dining.
          </h1>
          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.2rem)', 
            color: 'rgba(255, 255, 255, 0.8)', 
            marginBottom: '3rem',
            maxWidth: '550px',
            lineHeight: 1.6
          }}>
            From the heart of South India to your plate. Experience a legacy of flavor, tradition, and purity in every bite.
          </p>
          
          <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
            <motion.button 
              onClick={onOrderClick}
              whileHover={{ scale: 1.05, backgroundColor: 'var(--secondary)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                backgroundColor: 'rgba(212, 163, 115, 0.9)',
                color: 'var(--primary)',
                padding: '1.2rem 2.8rem',
                borderRadius: '50px',
                fontWeight: '700',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
              }}
            >
              <ShoppingBag size={20} />
              RESERVE A TABLE
            </motion.button>

            <motion.a 
              href="#menu"
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              style={{
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'var(--white)',
                padding: '1.2rem 2.5rem',
                borderRadius: '50px',
                fontWeight: '600',
                fontSize: '1rem',
                display: 'inline-block',
                textDecoration: 'none'
              }}
            >
              EXPLORE MENU
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Scroll Down */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
          position: 'absolute',
          bottom: '3rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '60px',
          background: 'linear-gradient(to bottom, var(--secondary), transparent)'
        }}
      />
    </section>
  );
};

export default Hero;
