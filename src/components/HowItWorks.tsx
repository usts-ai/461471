import React from 'react';
import { motion } from 'framer-motion';
import { FaUserPlus, FaCarSide, FaMapMarkedAlt, FaShieldAlt } from 'react-icons/fa';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <FaUserPlus className="text-3xl" />,
      title: "Inscrivez-vous",
      description: "Créez votre compte en quelques clics et remplissez votre profil",
      color: "bg-blue-500"
    },
    {
      icon: <FaCarSide className="text-3xl" />,
      title: "Réservez un convoyage",
      description: "Indiquez les points de départ et d'arrivée, la date et le véhicule",
      color: "bg-teal-500"
    },
    {
      icon: <FaMapMarkedAlt className="text-3xl" />,
      title: "Suivez en temps réel",
      description: "Visualisez la progression de votre véhicule sur la carte en direct",
      color: "bg-indigo-500"
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Récupérez votre véhicule",
      description: "Votre véhicule est livré en toute sécurité à destination",
      color: "bg-green-500"
    }
  ];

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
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
            Comment ça marche ?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            MOVE simplifie le convoyage de véhicules en 4 étapes simples. Notre processus est transparent, 
            sécurisé et vous offre une tranquillité d'esprit totale.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="relative"
              variants={itemVariants}
            >
              <motion.div 
                className="bg-white rounded-2xl shadow-xl p-6 h-full z-10 relative"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center text-white mb-6 mx-auto`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-center mb-3">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </motion.div>
              
              {/* Ligne de connexion entre les étapes (visible uniquement sur desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/3 right-0 w-full h-1 z-0">
                  <div className="h-0.5 bg-gray-300 w-full relative">
                    <div className="absolute right-0 w-3 h-3 -mt-1.5 -mr-1.5 transform rotate-45 border-t-2 border-r-2 border-gray-300"></div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="bg-[#0D47A1] rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Prêt à essayer MOVE ?
              </h3>
              <p className="text-blue-100 mb-8 text-lg">
                Rejoignez des milliers d'utilisateurs satisfaits qui font confiance à MOVE pour le convoyage de leurs véhicules.
                Téléchargez notre application et commencez dès maintenant !
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <motion.button
                  className="bg-white text-[#0D47A1] font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.6,9.48l-1.91-3.31c-.14-.24-.07-.54,.14-.72,.21-.18,.54-.14,.72,.07l2.03,3.52c.12,.21,.07,.47-.12,.64s-.44,.18-.64,.06l-.22-.26ZM12,17.74c-.39,0-.72-.34-.72-.72V2.5c0-.39,.34-.72,.72-.72s.72,.34,.72,.72V17.02c0,.39-.33,.72-.72,.72Zm-5.6-8.26l-1.91,3.31c-.14,.24-.43,.31-.64,.18-.21-.14-.28-.43-.14-.64L5.74,8.81c.17-.29,.5-.37,.78-.2,.29,.17,.37,.5,.2,.78l-.32,.09Z"/>
                  </svg>
                  App Store
                </motion.button>
                <motion.button
                  className="bg-white text-[#0D47A1] font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.52,20.3c-.46,0-.92-.12-1.33-.37-.61-.36-.98-.94-1.11-1.59-.13-.66,.05-1.28,.47-1.74L15.5,2.3c.56-.61,1.53-.77,2.26-.35,.73,.42,1.01,1.26,.66,1.99l-4.14,8.44c-.14,.3-.12,.64,.09,.92,.21,.28,.53,.44,.88,.44h3.46c.45,0,.85,.24,1.08,.62,.23,.38,.23,.86,.02,1.26l-4.28,7.95c-.31,.58-.91,.95-1.57,.95h-8.34Z"/>
                  </svg>
                  Google Play
                </motion.button>
              </div>
            </div>
            <div className="bg-[#0A3F8E] p-8 md:p-12 relative overflow-hidden hidden md:block">
              <div className="relative z-10 h-full flex items-center justify-center">
                <motion.img 
                  src="https://images.unsplash.com/photo-1621929747188-0b4dc28498ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                  alt="Application Mobile MOVE" 
                  className="max-h-96 rounded-xl shadow-2xl transform -rotate-6"
                  initial={{ y: 20, rotate: -12, opacity: 0 }}
                  whileInView={{ y: 0, rotate: -6, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                />
              </div>
              
              {/* Formes décoratives */}
              <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-blue-400 rounded-full opacity-20"></div>
              <div className="absolute bottom-1/3 left-1/3 w-24 h-24 bg-[#40E0D0] rounded-full opacity-20"></div>
              <div className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-blue-300 rounded-full opacity-20"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
