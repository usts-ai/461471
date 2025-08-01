import React from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <footer className="bg-[#002D62] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div 
            className="col-span-1 md:col-span-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="flex items-center mb-4">
              <FaCar className="text-3xl text-[#40E0D0] mr-2" />
              <span className="font-bold text-xl tracking-tight">MOVE</span>
            </div>
            <p className="text-gray-300 mb-4">
              Solution de convoyage de véhicules sécurisée avec géolocalisation en temps réel.
            </p>
            <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, index) => (
                <motion.a 
                  key={index}
                  href="#" 
                  className="text-gray-300 hover:text-[#40E0D0]"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="text-xl" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="col-span-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-lg font-semibold mb-4 text-[#40E0D0]">Services</h3>
            <ul className="space-y-2">
              {["Convoyage particulier", "Convoyage professionnel", "Suivi en temps réel", "Transport sécurisé", "Service express"].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="col-span-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-lg font-semibold mb-4 text-[#40E0D0]">Liens utiles</h3>
            <ul className="space-y-2">
              {["À propos", "Comment ça marche", "FAQ", "Nous contacter", "Conditions d'utilisation", "Politique de confidentialité"].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="col-span-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-lg font-semibold mb-4 text-[#40E0D0]">Contact</h3>
            <p className="text-gray-300 mb-2">123 Avenue de la Mobilité</p>
            <p className="text-gray-300 mb-2">75000 Paris, France</p>
            <p className="text-gray-300 mb-2">contact@move-convoyage.fr</p>
            <p className="text-gray-300 mb-4">+33 1 23 45 67 89</p>
            
            <motion.button 
              className="bg-[#40E0D0] text-[#0D47A1] font-semibold py-2 px-4 rounded-full hover:bg-white transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
            </motion.button>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-gray-700 mt-10 pt-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} MOVE - Tous droits réservés
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
