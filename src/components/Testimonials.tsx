import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

// Données mockées pour la démo
const testimonials = [
  {
    name: "Sophie Martin",
    role: "Propriétaire d'une Tesla Model 3",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    content: "J'ai utilisé MOVE pour faire transporter ma voiture de Paris à Nice pendant mes vacances. Le service était impeccable, le suivi en temps réel m'a permis d'être sereine tout au long du trajet.",
    rating: 5
  },
  {
    name: "Thomas Dubois",
    role: "Gérant de concession automobile",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    content: "En tant que professionnel de l'automobile, je fais appel à MOVE régulièrement pour le transfert de véhicules entre concessions. La plateforme est fiable, rapide et sécurisée.",
    rating: 5
  },
  {
    name: "Julie Legrand",
    role: "Expatriée",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    content: "J'ai déménagé à l'étranger et MOVE a géré le transport de ma voiture jusqu'au port maritime. Le service client a été très réactif et le convoyeur très professionnel.",
    rating: 4
  },
  {
    name: "Marc Leroy",
    role: "Collectionneur de voitures",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    content: "Pour mes véhicules de collection, je ne fais confiance qu'à MOVE. Le niveau de sécurité et les garanties proposées sont exactement ce dont j'avais besoin pour transporter mes trésors.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D47A1] mb-4">
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Des milliers d'utilisateurs satisfaits nous font confiance chaque jour pour le convoyage de leurs véhicules.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image côté gauche (visible seulement sur desktop) */}
          <motion.div 
            className="hidden lg:flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <motion.img 
                src="https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                alt="Convoyage de véhicule" 
                className="rounded-2xl shadow-xl max-w-md"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              
              {/* Éléments décoratifs */}
              <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-[#40E0D0] opacity-20 z-0"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-[#0D47A1] opacity-20 z-0"></div>
              
              {/* Badge flottant */}
              <motion.div 
                className="absolute -right-10 top-10 bg-white rounded-lg shadow-xl p-3 flex items-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <div className="bg-green-100 rounded-full p-2 mr-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-gray-700">100% Sécurisé</p>
                  <p className="text-xs text-gray-500">Convoyeurs certifiés</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Carrousel de témoignages */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <motion.div 
                className="bg-white shadow-xl rounded-2xl p-8 relative z-10"
                key={activeTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                <FaQuoteLeft className="text-[#40E0D0] text-4xl mb-6 opacity-50" />
                
                <p className="text-gray-700 text-lg mb-6">
                  {testimonials[activeTestimonial].content}
                </p>
                
                <div className="flex items-center">
                  <img 
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonials[activeTestimonial].name}</h4>
                    <p className="text-gray-500 text-sm">{testimonials[activeTestimonial].role}</p>
                  </div>
                  <div className="ml-auto flex">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`${
                          i < testimonials[activeTestimonial].rating ? 'text-yellow-400' : 'text-gray-300'
                        } text-lg`} 
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Contrôles du carrousel */}
              <div className="mt-6 flex justify-between items-center">
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      className={`w-3 h-3 rounded-full ${
                        activeTestimonial === index ? 'bg-[#0D47A1]' : 'bg-gray-300'
                      }`}
                      onClick={() => setActiveTestimonial(index)}
                      aria-label={`Témoignage ${index + 1}`}
                    />
                  ))}
                </div>

                <div className="flex space-x-2">
                  <motion.button
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0D47A1] hover:text-white transition-colors"
                    onClick={() => setActiveTestimonial(prev => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Témoignage précédent"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0D47A1] hover:text-white transition-colors"
                    onClick={() => setActiveTestimonial(prev => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Témoignage suivant"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Badges de confiance */}
        <motion.div 
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { number: "5000+", label: "Convoyages réussis" },
            { number: "98%", label: "Clients satisfaits" },
            { number: "100%", label: "Véhicules assurés" },
            { number: "24/7", label: "Service client" },
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-3xl font-bold text-[#0D47A1]">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
