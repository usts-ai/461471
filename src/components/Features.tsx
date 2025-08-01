import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaMapMarkedAlt, FaUserCheck, FaMobileAlt, FaRegClock, FaCreditCard } from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FaShieldAlt className="text-[#40E0D0]" size={32} />,
      title: "Sécurité maximale",
      description: "Tous nos convoyeurs sont vérifiés, formés et assurés pour garantir la sécurité de votre véhicule."
    },
    {
      icon: <FaMapMarkedAlt className="text-[#40E0D0]" size={32} />,
      title: "Suivi en temps réel",
      description: "Suivez la position de votre véhicule en temps réel grâce à notre système de géolocalisation avancé."
    },
    {
      icon: <FaUserCheck className="text-[#40E0D0]" size={32} />,
      title: "Convoyeurs vérifiés",
      description: "Tous nos convoyeurs passent par un processus de vérification rigoureux pour garantir un service de qualité."
    },
    {
      icon: <FaMobileAlt className="text-[#40E0D0]" size={32} />,
      title: "Application mobile",
      description: "Gérez vos convoyages, communiquez avec les convoyeurs et suivez vos véhicules depuis votre smartphone."
    },
    {
      icon: <FaRegClock className="text-[#40E0D0]" size={32} />,
      title: "Service express",
      description: "Besoin urgent ? Notre service express vous garantit une prise en charge rapide de votre véhicule."
    },
    {
      icon: <FaCreditCard className="text-[#40E0D0]" size={32} />,
      title: "Paiement sécurisé",
      description: "Payez en toute sécurité via notre plateforme avec des tarifs transparents et sans surprise."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D47A1] mb-4">
            Pourquoi choisir MOVE ?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            MOVE vous offre une solution complète pour le convoyage de vos véhicules,
            avec des fonctionnalités innovantes pour une expérience optimale.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-[#0D47A1]"
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
            >
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bannière CTA */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-[#0D47A1] to-[#0A3F8E] rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="p-8 md:p-12 relative">
            {/* Éléments décoratifs */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full opacity-5 transform translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#40E0D0] rounded-full opacity-5 transform -translate-x-5 translate-y-5"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
              <div className="text-white mb-6 md:mb-0">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Prêt à transporter votre véhicule ?</h3>
                <p className="text-blue-100">Obtenez un devis instantané et réservez en quelques minutes.</p>
              </div>
              <motion.button
                className="bg-[#40E0D0] text-[#0D47A1] font-semibold py-3 px-8 rounded-full hover:bg-white transition-colors text-lg shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Demander un devis
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Logos partenaires */}
        <div className="mt-20">
          <p className="text-center text-gray-500 mb-8">Ils nous font confiance</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {[1, 2, 3, 4, 5].map((_, index) => (
              <motion.div 
                key={index}
                className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.6 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="h-10 w-24 bg-gray-300 rounded flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">LOGO {index + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
