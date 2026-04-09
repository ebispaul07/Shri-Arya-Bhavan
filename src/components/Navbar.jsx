import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';

const Navbar = ({ onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Signature', href: '#signatures' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#experience' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  const navbarStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    padding: isScrolled ? '0.7rem 0' : '1.2rem 0',
    backgroundColor: isScrolled ? 'rgba(10, 46, 36, 0.98)' : 'transparent',
    backdropFilter: isScrolled ? 'blur(15px)' : 'none',
    boxShadow: isScrolled ? '0 10px 40px rgba(0,0,0,0.2)' : 'none',
    color: 'var(--white)',
  };

  return (
    <nav style={navbarStyle}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo area */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <h1 style={{ 
            fontFamily: 'var(--serif)', 
            fontSize: isScrolled ? '1.4rem' : '1.6rem', 
            margin: 0,
            letterSpacing: '0.08rem',
            color: 'var(--secondary)',
            transition: 'all 0.4s',
            lineHeight: 1,
            fontWeight: '700'
          }}>
            SHRI ARYA BHAVAN
          </h1>
          <span style={{ 
            fontSize: '0.6rem', 
            letterSpacing: '0.2rem', 
            color: 'var(--white)', 
            opacity: 0.7,
            marginTop: '0.4rem',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            SINCE LEGACY
          </span>
        </motion.div>

        {/* Desktop Links - Professional Font & Sizing */}
        <div className="hidden md-flex" style={{ gap: '2rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <motion.a 
              key={link.name}
              href={link.href}
              whileHover={{ color: 'var(--secondary)', y: -2 }}
              style={{ 
                color: 'inherit', 
                textDecoration: 'none', 
                fontWeight: '500',
                fontSize: '0.85rem',
                letterSpacing: '0.1rem',
                fontFamily: 'var(--serif)',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease'
              }}
            >
              {link.name}
            </motion.a>
          ))}
          
          <motion.button
            onClick={onOrderClick}
            whileHover={{ scale: 1.05, backgroundColor: 'var(--secondary-light)', color: 'var(--primary)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              backgroundColor: 'var(--secondary)',
              color: 'var(--primary)',
              border: 'none',
              padding: '0.75rem 1.6rem',
              borderRadius: '50px',
              fontWeight: '700',
              fontSize: '0.8rem',
              letterSpacing: '0.05rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
            }}
          >
            <ShoppingBag size={16} />
            RESERVE A TABLE
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md-hidden" style={{ display: 'flex', alignItems: 'center' }}>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ background: 'none', border: 'none', color: 'var(--white)', cursor: 'pointer', padding: '0.5rem' }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            style={{ 
              backgroundColor: 'var(--primary)', 
              overflow: 'hidden',
              transformOrigin: 'top',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              borderTop: '1px solid rgba(255,255,255,0.05)'
            }}
          >
            <div className="container" style={{ padding: '2.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ 
                    color: 'var(--white)', 
                    textDecoration: 'none', 
                    fontSize: '1.2rem', 
                    fontWeight: '500',
                    fontFamily: 'var(--serif)',
                    letterSpacing: '0.05rem'
                  }}
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => { onOrderClick(); setIsMobileMenuOpen(false); }}
                style={{
                  backgroundColor: 'var(--secondary)',
                  color: 'var(--primary)',
                  border: 'none',
                  padding: '1.2rem',
                  borderRadius: '16px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  marginTop: '1rem',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                }}
              >
                RESERVE A TABLE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
