import React from 'react';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" style={{ 
      backgroundColor: 'var(--primary)', 
      color: 'var(--white)', 
      paddingTop: '80px', 
      paddingBottom: '40px' 
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '4rem',
          marginBottom: '60px'
        }}>
          {/* Brand Col */}
          <div>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '0.4rem', color: 'var(--secondary)' }}>
              SHRI ARYA BHAVAN
            </h3>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.15rem', color: 'var(--white)', opacity: 0.6, display: 'block', marginBottom: '1.5rem', fontWeight: '600' }}>SINCE LEGACY</span>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.8', marginBottom: '2rem' }}>
              Traditional vegetarian craftsmanship served with modern elegance. A legacy of taste and purity passed down through generations.
            </p>
            <div style={{ display: 'flex', gap: '1.2rem' }}>
              {/* Instagram */}
              <a href="#" style={{ 
                color: 'var(--white)', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                transition: 'all 0.3s'
              }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'} 
                 onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              {/* Facebook */}
              <a href="#" style={{ 
                color: 'var(--white)', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                transition: 'all 0.3s'
              }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'} 
                 onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              {/* X */}
              <a href="#" style={{ 
                color: 'var(--white)', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                transition: 'all 0.3s'
              }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'} 
                 onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
              </a>
            </div>
          </div>

          {/* Contact Col */}
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', letterSpacing: '0.1rem' }}>CONTACT US</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <MapPin size={20} color="var(--secondary)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>Bypass, Eanchakkal, Thiruvananthapuram,<br />Kerala 695008</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Phone size={20} color="var(--secondary)" />
                <a href="tel:07306990142" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>073069 90142</a>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Mail size={20} color="var(--secondary)" />
                <a href="mailto:info@shriaryabhavan.com" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>info@shriaryabhavan.com</a>
              </div>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', letterSpacing: '0.1rem' }}>QUICK LINKS</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none', padding: 0 }}>
              <li><a href="#home" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Home</a></li>
              <li><a href="#signatures" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Signature Dishes</a></li>
              <li><a href="#menu" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Our Menu</a></li>
              <li><a href="#reviews" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Guest Reviews</a></li>
              <li><a href="#location" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Find Us</a></li>
            </ul>
          </div>
        </div>

        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: '30px', 
          textAlign: 'center',
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.5)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <span>&copy; {new Date().getFullYear()} Shri Arya Bhavan Restaurant. All Rights Reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
