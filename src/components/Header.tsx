import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaMapMarkerAlt, FaUserAlt, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D47A1] bg-opacity-95 shadow-lg py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <FaCar className="text-3xl text-[#40E0D0] mr-2" />
            <span className="font-bold text-xl md:text-2xl text-white tracking-tight">
              MOVE
            </span>
          </motion.div>

          {/* Menu pour Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Accueil", "Comment ça marche", "Nos services", "Tarifs", "Contact"].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-white font-medium hover:text-[#40E0D0] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="bg-[#40E0D0] text-[#0D47A1] font-semibold py-2 px-4 rounded-full hover:bg-white transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Réserver
            </motion.button>
          </nav>

          {/* Bouton du menu pour Mobile */}
          <div className="md:hidden">
            <motion.button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white text-2xl focus:outline-none"
              whileTap={{ scale: 0.9 }}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <motion.nav
        className={`md:hidden absolute w-full bg-[#0D47A1] bg-opacity-95 shadow-lg ${menuOpen ? 'block' : 'hidden'}`}
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: menuOpen ? 'auto' : 0, 
          opacity: menuOpen ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col space-y-4">
            {["Accueil", "Comment ça marche", "Nos services", "Tarifs", "Contact"].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-white font-medium hover:text-[#40E0D0] transition-colors py-2 border-b border-blue-700"
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="bg-[#40E0D0] text-[#0D47A1] font-semibold py-2 px-4 rounded-full hover:bg-white transition-colors mt-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Réserver
            </motion.button>
          </div>
        </div>
      </motion.nav>
    </motion.header>
  );
};

export default Header;
