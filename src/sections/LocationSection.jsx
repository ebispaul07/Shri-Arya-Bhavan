import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, ExternalLink, Navigation, Clock } from 'lucide-react';

const LocationSection = () => {
  const mapLink = "https://www.google.com/maps/dir//Shri+Arya+Bhavan,+Bypass,+Eanchakkal,+Thiruvananthapuram,+Kerala+695008/@8.4754,76.9248,15z";
  
  // Specific Google Maps embed for the Eanchakkal Bypass location
  const iframeSrc = "https://maps.google.com/maps?q=Shri+Arya+Bhavan,+Bypass,+Eanchakkal,+Thiruvananthapuram,+Kerala+695008&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="location" className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span style={{ color: 'var(--secondary)', fontWeight: '600', letterSpacing: '0.15rem', display: 'block', marginBottom: '1rem' }}>
              VISIT US
            </span>
            <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '2rem' }}>Our New Home in Trivandrum</h2>
            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.8' }}>
              We've brought the legacy of Shri Arya Bhavan to the heart of the capital. Experience the same purity and taste at our Eanchakkal bypass location.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--secondary)', backgroundColor: 'rgba(212, 163, 115, 0.1)', padding: '0.8rem', borderRadius: '12px' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '700', color: 'var(--primary)', marginBottom: '0.3rem' }}>Address</h4>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Bypass, Eanchakkal, Thiruvananthapuram,<br />Kerala 695008</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--secondary)', backgroundColor: 'rgba(212, 163, 115, 0.1)', padding: '0.8rem', borderRadius: '12px' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '700', color: 'var(--primary)', marginBottom: '0.3rem' }}>Phone</h4>
                  <p style={{ color: 'var(--text-light)' }}>073069 90142</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--secondary)', backgroundColor: 'rgba(212, 163, 115, 0.1)', padding: '0.8rem', borderRadius: '12px' }}>
                  <Clock size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '700', color: 'var(--primary)', marginBottom: '0.3rem' }}>Working Hours</h4>
                  <p style={{ color: 'var(--text-light)' }}>Mon - Sun: 7:00 AM - 10:30 PM</p>
                </div>
              </div>
            </div>

            <motion.a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                backgroundColor: 'var(--primary)',
                color: 'var(--white)',
                padding: '1.2rem 2.5rem',
                borderRadius: '50px',
                fontWeight: '700',
                boxShadow: '0 10px 20px rgba(10, 46, 36, 0.15)',
                textDecoration: 'none'
              }}
            >
              <Navigation size={20} />
              GET DIRECTIONS
            </motion.a>
          </motion.div>

          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ 
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
              height: '500px'
            }}
          >
            <iframe 
              src={iframeSrc}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            <div style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              backgroundColor: 'var(--white)',
              padding: '1rem 1.5rem',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem'
            }}>
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} 
                transition={{ duration: 1.5, repeat: Infinity }} 
                style={{ width: '10px', height: '10px', backgroundColor: '#e53935', borderRadius: '50%' }} 
              />
              <span style={{ fontWeight: '700', fontSize: '0.8rem', color: 'var(--primary)' }}>Live Location</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default LocationSection;
