import React from 'react';
import { motion } from 'framer-motion';
import tiffinImg from '../assets/tiffin.png';
import thaliImg from '../assets/thali.png';
import tikkaImg from '../assets/tikka.png';

const SignatureCard = ({ img, title, desc, price, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    viewport={{ once: true }}
    style={{
      backgroundColor: 'var(--white)',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      position: 'relative',
      zIndex: 2,
      border: '1px solid rgba(212, 163, 115, 0.1)'
    }}
  >
    <div style={{ height: '320px', overflow: 'hidden', position: 'relative' }}>
        <div style={{ 
            position: 'absolute', 
            top: '1rem', 
            right: '1rem', 
            backgroundColor: 'var(--secondary)', 
            color: 'var(--primary)', 
            padding: '0.4rem 1rem', 
            borderRadius: '50px', 
            fontSize: '0.75rem', 
            fontWeight: '800', 
            zIndex: 10,
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
        }}>
            SIGNATURE
        </div>
      <motion.img 
        src={img} 
        alt={title} 
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.6 }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
      />
    </div>
    <div style={{ padding: '2.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
        <h3 style={{ fontSize: '1.6rem', fontWeight: '700', color: 'var(--primary)', fontFamily: 'var(--serif)' }}>{title}</h3>
        <span style={{ color: 'var(--secondary)', fontWeight: '800', fontSize: '1.4rem' }}>{price}</span>
      </div>
      <p style={{ color: 'var(--text-light)', fontSize: '1rem', marginBottom: '2rem', lineHeight: '1.7', opacity: 0.9 }}>{desc}</p>
      <button style={{ 
        marginTop: 'auto',
        color: 'var(--primary)', 
        fontWeight: '800', 
        fontSize: '0.8rem', 
        letterSpacing: '0.15rem',
        borderBottom: '2px solid var(--secondary)',
        alignSelf: 'flex-start',
        paddingBottom: '4px',
        textTransform: 'uppercase'
      }}>
        CURATED CHOICE
      </button>
    </div>
  </motion.div>
);

const Signature = () => {
  const items = [
    {
      img: tiffinImg,
      title: "Special Mini Tiffin",
      desc: "A grandiose symphony of 10+ South Indian items: Idly, Vada, Upma, Pongal, and Sweet Kesari, served with fresh Sambar and Chutneys.",
      price: "₹99",
      delay: 0
    },
    {
      img: thaliImg,
      title: "Arya Bhavan Meals",
      desc: "The ultimate traditional feast. A curated selection of rice, sambar, rasam, freshly made curries, and papad served in absolute purity.",
      price: "₹140",
      delay: 0.2
    },
    {
      img: tikkaImg,
      title: "Malai Paneer Tikka",
      desc: "Soft cubes of paneer marinated in a creamy blend of cashews, yogurt, and aromatic herbs, then grilled to a smoky, golden perfection.",
      price: "₹210",
      delay: 0.4
    }
  ];

  return (
    <section id="signatures" className="section-padding" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#0A2E24' }}>
      
      {/* Dynamic "Live" Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, var(--secondary) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />

      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-10%',
          width: '1000px',
          height: '1000px',
          background: 'radial-gradient(circle, var(--secondary) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '0.1rem' }}
            whileInView={{ opacity: 1, letterSpacing: '0.2rem' }}
            style={{ color: 'var(--secondary)', fontWeight: '700', textTransform: 'uppercase', display: 'block', marginBottom: '1.2rem' }}
          >
            CULINARY EXCELLENCE
          </motion.span>
          <h2 style={{ fontSize: '3.5rem', color: 'var(--white)', marginBottom: '1.5rem', fontFamily: 'var(--serif)' }}>The Gems of Shri Arya Bhavan</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8' }}>
            Handpicked favorites that represent the peak of vegetarian craftsmanship and authenticity.
          </p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '3rem' 
        }}>
          {items.map((item, index) => (
            <SignatureCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Signature;
