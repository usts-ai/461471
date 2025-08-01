import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCarSide, FaMapMarkerAlt, FaRoute, FaCheckCircle } from 'react-icons/fa';
import Map from 'react-map-gl';

// Données mockées pour la démo
const mockVehicleData = {
  startLocation: "Paris, France",
  endLocation: "Lyon, France",
  currentLocation: "Mâcon, France",
  vehicleType: "Berline",
  licensePlate: "AB-123-CD",
  driverName: "Thomas Dupont",
  estimatedArrival: "15:30",
  distanceRemaining: "98 km",
  status: "En cours",
  progress: 68
};

const LiveTracking: React.FC = () => {
  const [progress, setProgress] = useState(mockVehicleData.progress);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Animation de la progression pour la démo
    const interval = setInterval(() => {
      setProgress(prevProgress => {
        const newProgress = prevProgress + 0.5;
        return newProgress > 100 ? 100 : newProgress;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const infoItems = [
    { icon: <FaCarSide />, label: "Véhicule", value: mockVehicleData.vehicleType },
    { icon: <FaMapMarkerAlt />, label: "Destination", value: mockVehicleData.endLocation },
    { icon: <FaRoute />, label: "Distance restante", value: mockVehicleData.distanceRemaining },
    { icon: <FaCheckCircle />, label: "Statut", value: mockVehicleData.status }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D47A1] mb-4">
            Suivi en temps réel
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Visualisez la progression de votre convoyage en temps réel. Notre système GPS vous permet de suivre votre véhicule tout au long de son trajet.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informations du trajet */}
          <motion.div 
            className="lg:col-span-1 bg-white rounded-2xl shadow-xl p-6 order-2 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#0D47A1]">Informations du trajet</h3>
                <p className="text-gray-500">Convoi #MOV-24985</p>
              </div>
              <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                En cours
              </span>
            </div>

            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>Progression</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <motion.div
                  className="h-2.5 rounded-full bg-[#40E0D0]"
                  style={{ width: `${progress}%` }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1 }}
                ></motion.div>
              </div>
            </div>

            <div className="space-y-5 mb-6">
              {infoItems.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#0D47A1]">
                    {item.icon}
                  </div>
                  <div className="ml-4">
                    <p className="text-gray-500 text-sm">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-5">
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
                  alt="Thomas Dupont"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="ml-4">
                  <h4 className="font-medium">{mockVehicleData.driverName}</h4>
                  <p className="text-gray-500 text-sm">Convoyeur</p>
                </div>
                <motion.button 
                  className="ml-auto bg-[#0D47A1] text-white rounded-full h-10 w-10 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Carte */}
          <motion.div 
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-xl h-[500px] order-1 lg:order-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-full w-full bg-gradient-to-br from-blue-100 to-blue-50 relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-full h-full max-w-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Carte de suivi"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute top-0 left-0 w-full h-full">
                    {/* Indicateurs sur la carte */}
                    <motion.div 
                      className="absolute top-[30%] left-[20%] w-3 h-3 bg-green-500 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                    <motion.div 
                      className="absolute top-[30%] left-[20%] w-10 h-10 bg-green-500 rounded-full opacity-20"
                      animate={{ scale: [1, 3, 1], opacity: [0.2, 0, 0.2] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                    
                    <div className="absolute top-[20%] left-[10%] bg-white px-2 py-1 rounded shadow-md text-xs">
                      {mockVehicleData.startLocation}
                    </div>
                    
                    <div className="absolute bottom-[20%] right-[20%] bg-white px-2 py-1 rounded shadow-md text-xs">
                      {mockVehicleData.endLocation}
                    </div>

                    {/* Marqueur du véhicule */}
                    <motion.div 
                      className="absolute"
                      style={{
                        top: '30%',
                        left: `calc(20% + ${progress * 0.6}%)`,
                      }}
                    >
                      <div className="bg-[#0D47A1] text-white p-1 rounded-full shadow-lg">
                        <FaCarSide size={20} />
                      </div>
                    </motion.div>

                    {/* Ligne de progression */}
                    <svg className="absolute inset-0 w-full h-full" style={{ zIndex: -1 }}>
                      <motion.path
                        d="M 120,150 Q 200,100 300,200 T 550,250"
                        fill="none"
                        stroke="#0D47A1"
                        strokeWidth="3"
                        strokeDasharray="5,5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: progress / 100 }}
                        transition={{ duration: 1 }}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveTracking;
