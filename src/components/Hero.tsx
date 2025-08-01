import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaShieldAlt, FaClock } from 'react-icons/fa';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Fond avec gradient et overlay */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D47A1] to-[#002D62] opacity-85"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 py-16 md:py-0">
        <motion.div 
          className="flex flex-col md:flex-row items-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <div className="w-full md:w-1/2 text-white mb-8 md:mb-0">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              variants={itemVariants}
            >
              Convoyage de véhicules <span className="text-[#40E0D0]">sécurisé</span> et <span className="text-[#40E0D0]">géolocalisé</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed"
              variants={itemVariants}
            >
              MOVE vous permet de faire transporter votre véhicule d'un point A à un point B en toute sécurité, 
              avec un suivi en temps réel et des convoyeurs professionnels vérifiés.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap space-y-4 sm:space-y-0 sm:space-x-4"
              variants={itemVariants}
            >
              <motion.button
                className="bg-[#40E0D0] text-[#0D47A1] font-semibold py-3 px-6 rounded-full hover:bg-white transition-colors text-lg w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Réserver maintenant
              </motion.button>
              
              <motion.button
                className="border-2 border-[#40E0D0] text-white font-semibold py-3 px-6 rounded-full hover:bg-[#40E0D0] hover:text-[#0D47A1] transition-colors text-lg w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Comment ça marche
              </motion.button>
            </motion.div>
          </div>
          
          <motion.div 
            className="w-full md:w-1/2 md:pl-8"
            variants={itemVariants}
          >
            <motion.div 
              className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20 shadow-xl"
              whileHover={{ y: -5 }}
            >
              <div className="relative aspect-video overflow-hidden rounded-xl mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Convoyage de véhicule" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Convoi en cours</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
                {[
                  { icon: <FaMapMarkedAlt className="text-[#40E0D0] text-2xl mb-2" />, title: "Suivi GPS", desc: "En temps réel" },
                  { icon: <FaShieldAlt className="text-[#40E0D0] text-2xl mb-2" />, title: "Sécurisé", desc: "Convoyeurs vérifiés" },
                  { icon: <FaClock className="text-[#40E0D0] text-2xl mb-2" />, title: "Rapide", desc: "Service express disponible" }
                ].map((feature, index) => (
                  <motion.div 
                    key={index}
                    className="text-center p-3 rounded-lg"
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  >
                    {feature.icon}
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm text-gray-300">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
