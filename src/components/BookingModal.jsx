import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MapPin, Calendar, Users, Clock, Send } from 'lucide-react';

const BookingModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(5, 20, 16, 0.8)',
            backdropFilter: 'blur(8px)'
          }}
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          style={{
            position: 'relative',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '900px',
            maxHeight: '90vh',
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}
        >
          {/* Info Section */}
          <div style={{ padding: '3rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <button 
              onClick={onClose}
              style={{ 
                position: 'absolute', 
                top: '1.5rem', 
                left: '1.5rem', 
                background: 'rgba(255,255,255,0.1)', 
                border: 'none', 
                color: '#fff', 
                padding: '0.8rem', 
                borderRadius: '50%', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10
              }}
            >
              <X size={20} />
            </button>

            <h2 style={{ fontSize: '2.5rem', color: 'var(--white)', marginBottom: '1.5rem', fontFamily: 'var(--serif)' }}>
              Reserve a <span style={{ color: 'var(--secondary)' }}>Table</span>
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '3rem', lineHeight: '1.7' }}>
              Experience the legacy of authentic South Indian hospitality. Secure your dining experience with us.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ backgroundColor: 'rgba(212, 163, 115, 0.2)', padding: '1rem', borderRadius: '12px', color: 'var(--secondary)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--white)', fontWeight: '600', marginBottom: '0.2rem' }}>Phone</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>073069 90142</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ backgroundColor: 'rgba(212, 163, 115, 0.2)', padding: '1rem', borderRadius: '12px', color: 'var(--secondary)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--white)', fontWeight: '600', marginBottom: '0.2rem' }}>Address</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>Bypass, Eanchakkal, Thiruvananthapuram, Kerala 695008</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form Section */}
          <div style={{ padding: '3rem', backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--white)', marginBottom: '2rem', fontWeight: '600' }}>Table Reservation</h3>
            
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Guests</label>
                  <div style={{ position: 'relative' }}>
                    <Users size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
                    <input type="number" placeholder="2" style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem 1rem 0.8rem 2.5rem', borderRadius: '8px', color: '#fff' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Date</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
                    <input type="date" style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem 1rem 0.8rem 2.5rem', borderRadius: '8px', color: '#fff' }} />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Time Slot</label>
                <div style={{ position: 'relative' }}>
                  <Clock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
                  <select style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem 1rem 0.8rem 2.5rem', borderRadius: '8px', color: '#fff', appearance: 'none' }}>
                    <option>7:30 AM - Breakfast</option>
                    <option>1:00 PM - Lunch</option>
                    <option>7:30 PM - Dinner</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Special Requests</label>
                <textarea rows="3" placeholder="Any specific requirements?" style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px', color: '#fff', resize: 'none' }} />
              </div>

              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: 'var(--secondary)' }}
                whileTap={{ scale: 0.98 }}
                style={{
                  backgroundColor: 'rgba(212, 163, 115, 0.8)',
                  color: 'var(--primary)',
                  padding: '1.2rem',
                  borderRadius: '12px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.8rem',
                  marginTop: '0.5rem'
                }}
              >
                <Send size={18} />
                CONFIRM BOOKING
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
