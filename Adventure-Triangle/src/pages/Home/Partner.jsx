import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mountain, Users, Handshake, Star, ArrowRight, Globe, Award, Zap } from 'lucide-react';

function Partner() {
  const logosRef = useRef(null);
  const containerRef = useRef(null);
  const [centerPosition, setCenterPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showHandshake, setShowHandshake] = useState(false);

  const navigate = useNavigate();

  const handleClick = () => {
    setShowHandshake(true);
    setTimeout(() => {
      navigate('/partner');
    }, 2000);
  };

  // Adventure/outdoor brand logos with color variants
  const partnerLogos = [
    {
      url: "https://cdn.worldvectorlogo.com/logos/the-north-face-1.svg",
      name: "The North Face",
      color: "from-slate-800 to-slate-900",
      category: "Outdoor Gear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/patagonia.svg",
      name: "Patagonia",
      color: "from-blue-600 to-emerald-600",
      category: "Sustainable Gear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/columbia-4.svg",
      name: "Columbia",
      color: "from-blue-700 to-red-600",
      category: "Adventure Wear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/merrell-1.svg",
      name: "Merrell",
      color: "from-orange-500 to-amber-400",
      category: "Footwear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/arcteryx.svg",
      name: "Arc'teryx",
      color: "from-slate-600 to-slate-800",
      category: "Technical Gear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/black-diamond-equipment.svg",
      name: "Black Diamond",
      color: "from-gray-900 to-slate-800",
      category: "Climbing Gear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/osprey-1.svg",
      name: "Osprey",
      color: "from-emerald-600 to-blue-700",
      category: "Backpacks"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/salomon-group.svg",
      name: "Salomon",
      color: "from-red-600 to-blue-600",
      category: "Trail Running"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/kelty-1.svg",
      name: "Kelty",
      color: "from-emerald-600 to-emerald-800",
      category: "Camping Gear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/recreational-equipment-inc.svg",
      name: "REI",
      color: "from-emerald-700 to-blue-900",
      category: "Outdoor Retail"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/marmot-1.svg",
      name: "Marmot",
      color: "from-amber-500 to-emerald-600",
      category: "Mountain Gear"
    },
    {
      url: "https://cdn.worldvectorlogo.com/logos/msr-1.svg",
      name: "MSR",
      color: "from-red-700 to-orange-600",
      category: "Expedition Gear"
    }
  ];

  useEffect(() => {
    const logosContainer = logosRef.current;
    const container = containerRef.current;
    if (!logosContainer || !container) return;

    const logos = logosContainer.querySelectorAll('.logo-item');
    let position = 0;
    let animationId;
    let lastTimestamp = 0;
    const speed = isHovered ? 0.3 : 0.8;

    const updateCenterPosition = () => {
      setCenterPosition(container.offsetWidth / 2);
    };

    updateCenterPosition();
    window.addEventListener('resize', updateCenterPosition);

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (deltaTime > 16) {
        position -= speed * (deltaTime / 16);

        const firstLogo = logos[0];
        if (position <= -firstLogo.offsetWidth) {
          position += firstLogo.offsetWidth;
          logosContainer.appendChild(firstLogo);
        }

        logosContainer.style.transform = `translateX(${position}px)`;

        logos.forEach(logo => {
          const logoRect = logo.getBoundingClientRect();
          const logoCenter = logoRect.left + logoRect.width / 2;
          const distanceFromCenter = Math.abs(logoCenter - centerPosition);
          const maxDistance = container.offsetWidth / 2;

          const scale = Math.max(0.5, 1.8 - Math.pow(distanceFromCenter / maxDistance, 0.8) * 1.2);
          const opacity = 0.4 + (scale - 0.5) * 1.5;
          const zIndex = Math.floor(scale * 100);
          const blur = Math.max(0, (1 - scale) * 4);

          logo.style.transform = `scale(${scale}) perspective(1000px) translateZ(${(scale - 0.5) * 50}px)`;
          logo.style.opacity = `${opacity}`;
          logo.style.zIndex = `${zIndex}`;
          logo.style.filter = `blur(${blur}px) grayscale(${1 - scale}) brightness(${0.6 + scale * 0.4})`;
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', updateCenterPosition);
    };
  }, [centerPosition, isHovered]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-green-500 via-blue-500 to-violet-500 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {/* Soft gradient mesh */}
        <div className="absolute top-0 left-0 w-full h-full">
          <svg viewBox="0 0 1000 1000" className="w-full h-full opacity-20">
            <defs>
              <radialGradient id="gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#gradient)" />
          </svg>
        </div>
        
        {/* Ultra-subtle geometric patterns */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-blue-100/5 to-indigo-100/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-emerald-100/5 to-blue-100/5 rounded-full blur-[100px]"></div>
        
        {/* Delicate particle animation */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              backgroundColor: i % 4 === 0 ? '#3b82f6' : 
                              i % 4 === 1 ? '#10b981' : 
                              i % 4 === 2 ? '#8b5cf6' :
                              '#f59e0b',
              width: Math.random() * 8 + 2,
              height: Math.random() * 8 + 2,
              opacity: Math.random() * 0.05 + 0.02,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
              transition: {
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }
            }}
          />
        ))}
      </div>

      {/* Enhanced Handshake Animation Modal */}
      <AnimatePresence>
        {showHandshake && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 15, stiffness: 100 }}
              className="bg-white backdrop-blur-xl p-12 rounded-3xl shadow-2xl text-center max-w-lg mx-4 border border-white/20"
            >
              <div className="relative w-80 h-72 mx-auto mb-8 flex items-end justify-center">
                {/* Enhanced Mountain Background */}
                <div className="absolute inset-0 flex items-end justify-center">
                  <div className="relative">
                    <div className="w-full h-40 bg-gradient-to-t from-emerald-600 via-emerald-700 to-emerald-800 rounded-t-full shadow-lg"></div>
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white rounded-full opacity-80"></div>
                    <div className="absolute top-8 left-1/3 w-4 h-4 bg-white/60 rounded-full"></div>
                    <div className="absolute top-6 right-1/3 w-6 h-6 bg-white/70 rounded-full"></div>
                  </div>
                </div>
                
                {/* Enhanced Left Person */}
                <motion.div
                  className="relative z-10"
                  initial={{ x: -100, y: 20 }}
                  animate={{
                    x: [-100, -50, -35],
                    y: [20, -15, 0],
                  }}
                  transition={{
                    duration: 1.2,
                    times: [0, 0.6, 1],
                    ease: "easeOut"
                  }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-200 to-blue-300 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-700" />
                    </div>
                  </div>
                  <motion.div
                    className="absolute -right-8 top-1/2 w-16 h-8 bg-gradient-to-r from-blue-100 to-blue-200 rounded-l-full origin-right shadow-lg"
                    initial={{ rotate: 0 }}
                    animate={{
                      rotate: [0, 50, 35],
                    }}
                    transition={{
                      duration: 1.2,
                      times: [0, 0.6, 1],
                      ease: "easeOut"
                    }}
                  />
                  <div className="absolute -left-3 top-10 w-8 h-10 bg-gradient-to-br from-orange-300 to-orange-400 rounded-lg shadow-md"></div>
                  <div className="absolute -left-1 top-12 w-4 h-6 bg-orange-500 rounded-sm"></div>
                </motion.div>

                {/* Enhanced Right Person */}
                <motion.div
                  className="relative z-10"
                  initial={{ x: 100, y: 20 }}
                  animate={{
                    x: [100, 50, 35],
                    y: [20, -15, 0],
                  }}
                  transition={{
                    duration: 1.2,
                    times: [0, 0.6, 1],
                    ease: "easeOut"
                  }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full flex items-center justify-center">
                      <Mountain className="w-6 h-6 text-emerald-700" />
                    </div>
                  </div>
                  <motion.div
                    className="absolute -left-8 top-1/2 w-16 h-8 bg-gradient-to-l from-emerald-100 to-emerald-200 rounded-r-full origin-left shadow-lg"
                    initial={{ rotate: 0 }}
                    animate={{
                      rotate: [0, -50, -35],
                    }}
                    transition={{
                      duration: 1.2,
                      times: [0, 0.6, 1],
                      ease: "easeOut"
                    }}
                  />
                  <div className="absolute -right-3 top-10 w-8 h-10 bg-gradient-to-br from-red-300 to-red-400 rounded-lg shadow-md"></div>
                  <div className="absolute -right-1 top-12 w-4 h-6 bg-red-500 rounded-sm"></div>
                </motion.div>

                {/* Enhanced Connecting Hands */}
                <motion.div
                  className="absolute z-30 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, type: "spring", damping: 10 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-200 to-amber-300 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                    <Handshake className="w-6 h-6 text-amber-700" />
                  </div>
                </motion.div>

                {/* Success particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                    initial={{ 
                      x: 0, 
                      y: 0, 
                      opacity: 0,
                      scale: 0 
                    }}
                    animate={{ 
                      x: (Math.random() - 0.5) * 200,
                      y: (Math.random() - 0.5) * 200,
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0]
                    }}
                    transition={{ 
                      delay: 1 + i * 0.1,
                      duration: 2,
                      ease: "easeOut"
                    }}
                    style={{
                      left: '50%',
                      top: '50%'
                    }}
                  />
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-4">
                  Partnership Initiated!
                </h2>
                <p className="text-slate-600 mb-6 text-lg">
                  Welcome to our adventure partner network
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="w-16 h-16 mx-auto border-4 border-t-transparent border-emerald-500 rounded-full animate-spin"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-8xl mx-auto px-6 py-20">
        {/* Vibrant Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-emerald-50 backdrop-blur-sm rounded-full border border-blue-200/50 shadow-lg mb-8"
          >
            <Star className="w-5 h-5 text-amber-500 mr-2" />
            <span className="text-slate-700 font-semibold">Trusted by Industry Leaders</span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-700 bg-clip-text text-transparent block">
              Our Adventure
            </span>
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block mt-2">
              Partners
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            We collaborate with the world's most trusted outdoor brands to deliver 
            <span className="text-emerald-600 font-semibold"> exceptional adventure experiences</span> and 
            <span className="text-blue-600 font-semibold"> premium gear solutions</span>
          </motion.p>

          {/* Animated Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
          >
            {[
              { icon: Globe, number: "50+", label: "Global Partners", color: "from-blue-500 to-blue-600" },
              { icon: Award, number: "15+", label: "Years Experience", color: "from-emerald-500 to-emerald-600" },
              { icon: Zap, number: "1M+", label: "Adventures Powered", color: "from-amber-500 to-amber-600" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-white to-slate-50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/80 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.number}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Logo Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div
            ref={containerRef}
            className="relative overflow-hidden h-48 md:h-72 lg:h-80 flex items-center rounded-3xl bg-gradient-to-br from-white/80 to-slate-50/80 backdrop-blur-sm border border-white/70 shadow-2xl"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Gradient overlays for smooth edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white/80 to-transparent z-20 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/80 to-transparent z-20 pointer-events-none"></div>
            
            <div
              ref={logosRef}
              className="absolute flex items-center space-x-12 md:space-x-16 lg:space-x-20 whitespace-nowrap h-full px-20"
            >
              {[...Array(3)].map((_, i) => (
                <React.Fragment key={`set-${i}`}>
                  {partnerLogos.map((logo, index) => (
                    <motion.div
                      key={`${i}-${index}`}
                      className="logo-item group inline-flex flex-col items-center justify-center p-6 md:p-8 rounded-3xl shadow-xl backdrop-blur-sm border border-white/60 hover:border-white/90 bg-white/80"
                      style={{
                        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                        height: '200px',
                        width: '280px',
                        willChange: 'transform, opacity, filter',
                      }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
                      }}
                    >
                      <div className="relative w-full h-full flex flex-col items-center justify-center">
                        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${logo.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                        
                        <div className="relative z-10 flex flex-col items-center justify-center h-full">
                          <img
                            src={logo.url}
                            alt={logo.name}
                            className="w-auto h-auto max-h-[60%] max-w-[70%] object-contain transition-all duration-300 group-hover:scale-110 mb-4"
                            loading="lazy"
                          />
                          
                          <div className="text-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                            <div className="text-sm font-bold text-slate-800 mb-1">{logo.name}</div>
                            <div className="text-xs text-slate-500 font-medium px-3 py-1 bg-slate-100 rounded-full">
                              {logo.category}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Enhanced mobile navigation */}
          <div className="flex justify-center mt-8 md:hidden">
            <div className="flex space-x-2 bg-white/70 backdrop-blur-sm rounded-full p-2 shadow-lg">
              {partnerLogos.slice(0, 5).map((_, i) => (
                <button
                  key={i}
                  className="w-3 h-3 rounded-full bg-slate-300 hover:bg-slate-400 transition-colors duration-200"
                  aria-label={`Go to partner ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Animated CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-br from-white to-slate-50 backdrop-blur-xl rounded-3xl p-12 md:p-16 shadow-2xl border border-white/60 max-w-4xl mx-auto"
          >
            <div className="mb-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
              >
                <Handshake className="w-10 h-10 text-white" />
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-3xl md:text-4xl font-bold mb-6"
              >
                <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent block">
                  Ready to join our
                </span>
                <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block mt-2">
                  adventure partner network?
                </span>
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed"
              >
                Partner with us to reach millions of adventure enthusiasts and grow your brand in the outdoor industry.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                onClick={handleClick}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  background: "linear-gradient(to right, #059669, #2563eb)"
                }}
                whileTap={{ scale: 0.97 }}
                className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
              >
                <span>Become an Adventure Partner</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
              
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.9)"
                }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 bg-white/90 backdrop-blur-sm text-slate-700 font-semibold rounded-2xl shadow-lg hover:shadow-xl border border-slate-200 transition-all duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>

            {/* Animated Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-wrap justify-center items-center gap-6 mt-12 pt-8 border-t border-slate-200/60"
            >
              {[
                "Trusted by 50+ brands",
                "15+ years experience",
                "Global reach"
              ].map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className="flex items-center text-slate-600"
                >
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    i === 0 ? 'bg-emerald-500' : 
                    i === 1 ? 'bg-blue-500' : 'bg-amber-500'
                  }`}></div>
                  <span className="text-sm font-medium">{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Partner;