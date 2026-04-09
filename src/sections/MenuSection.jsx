import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuData } from '../data/menu';

const MenuCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -10 }}
      style={{
        backgroundColor: 'var(--white)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
        <img 
          src={item.image} 
          alt={item.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        {item.highlight && (
          <div style={{ 
            position: 'absolute', 
            top: '1rem', 
            right: '1rem', 
            backgroundColor: 'var(--secondary)', 
            color: 'var(--primary)', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            fontSize: '0.7rem', 
            fontWeight: '700',
            letterSpacing: '0.05rem'
          }}>
            MUST TRY
          </div>
        )}
      </div>
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
          {item.name}
        </h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: '500', color: 'var(--text-light)', fontSize: '0.9rem' }}>Authentic Heritage</span>
          <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem' }}>{item.price}</span>
        </div>
      </div>
    </motion.div>
  );
};

const MenuSection = () => {
  const categories = Object.keys(menuData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="menu" className="section-padding" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--secondary)', fontWeight: '600', letterSpacing: '0.15rem', display: 'block', marginBottom: '1rem' }}>
            PURE & AUTHENTIC
          </span>
          <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>Our Curated Menu</h2>
          <p style={{ color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto' }}>
            Pure vegetarian delicacies crafted with tradition and love. Discover the essence of Arya Bhavan.
          </p>
          
          {/* Tabs */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            flexWrap: 'wrap', 
            gap: '1rem',
            marginTop: '3rem'
          }}>
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '1rem 2.2rem',
                  borderRadius: '12px',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  letterSpacing: '0.05rem',
                  border: 'none',
                  backgroundColor: activeCategory === cat ? 'var(--primary)' : 'var(--white)',
                  color: activeCategory === cat ? 'var(--white)' : 'var(--primary)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '2.5rem'
            }}
          >
            {menuData[activeCategory].map((item, idx) => (
              <MenuCard key={idx} item={item} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
