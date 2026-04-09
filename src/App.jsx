import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Signature from './sections/Signature';
import MenuSection from './sections/MenuSection';
import About from './sections/About';
import Reviews from './sections/Reviews';
import LocationSection from './sections/LocationSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Navbar onOrderClick={openModal} />
      <Hero onOrderClick={openModal} />
      <Signature />
      <MenuSection />
      <About />
      <Reviews />
      <LocationSection />
      <Footer />
      
      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

export default App;
