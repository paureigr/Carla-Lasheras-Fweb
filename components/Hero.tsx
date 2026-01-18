import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-secondary-50 pt-24 md:pt-20 pb-12 overflow-hidden">
      {/* Abstract Background Shapes - Updated Colors */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 md:w-96 md:h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 md:w-80 md:h-80 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 lg:gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full text-center lg:text-left space-y-6 md:space-y-8"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white shadow-sm border border-primary-100 text-primary-700 text-xs font-bold tracking-wide uppercase">
              {PERSONAL_INFO.title} | {PERSONAL_INFO.collegiateNumber}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 leading-[1.15]">
              Acompañando tu camino hacia el <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-500">bienestar emocional</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed px-2 lg:px-0">
              Especializada en psicología clínica e infanto-juvenil. Un espacio seguro para crecer, entenderse y superar los desafíos, con especial atención al TEA y la orientación familiar.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2 md:pt-4 w-full sm:w-auto">
              <a 
                href="#contact" 
                className="group flex items-center justify-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-full font-medium hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-300/50 hover:-translate-y-1 w-full sm:w-auto"
              >
                Agendar Consulta
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-medium hover:bg-secondary-50 hover:border-secondary-200 hover:text-secondary-700 transition-all shadow-sm hover:shadow-md w-full sm:w-auto"
              >
                Conocer Servicios
              </a>
            </div>

            <div className="pt-4 md:pt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-slate-500">
               <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 backdrop-blur-sm border border-slate-100 shadow-sm"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Disponible en Alcoy</span>
               <span className="hidden sm:inline text-slate-300">|</span>
               <span className="px-3 py-1 rounded-full bg-white/60 backdrop-blur-sm border border-slate-100 shadow-sm">Terapia Presencial y Online</span>
            </div>
          </motion.div>

          {/* Visual Content - 3D Effect - Mobile Optimized */}
          <div className="flex justify-center lg:justify-end relative pb-4 lg:pb-0 w-full">
             <motion.div 
               className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
             >
                {/* Background Blob spinning */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-200 to-secondary-200 rounded-full animate-[spin_10s_linear_infinite] opacity-70 blur-xl"></div>
                
                {/* 3D Container with Floating Animation */}
                <motion.div 
                  className="absolute inset-2 sm:inset-4 bg-white rounded-full shadow-2xl border-[6px] border-white overflow-hidden z-10"
                  whileHover={{ 
                    scale: 1.05, 
                    rotateX: 5, 
                    rotateY: -5,
                    boxShadow: "0px 20px 40px rgba(178, 92, 245, 0.2)"
                  }}
                  animate={{ 
                    y: [0, -15, 0], // Floating effect
                  }}
                  transition={{ 
                    y: { 
                      repeat: Infinity, 
                      duration: 4, 
                      ease: "easeInOut" 
                    }
                  }}
                  style={{ perspective: 1000 }}
                >
                  <img 
                    src="https://i.ibb.co/Pv4NV03M/80cb1ed2-ed93-4af3-b3d8-5acef1e37020.jpg" 
                    alt="Carla Lasheras - Psicóloga" 
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Floating Badge - CTA Improved - Mobile Optimized */}
                <motion.a 
                   href="#contact"
                   className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 md:translate-x-0 md:bottom-8 md:-left-12 w-[90%] md:w-auto bg-white/95 backdrop-blur-sm p-3 md:p-4 pr-4 md:pr-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-primary-100 flex items-center gap-3 md:gap-4 z-20 cursor-pointer group hover:-translate-y-1 hover:shadow-2xl hover:border-primary-200 transition-all duration-300 max-w-[320px]"
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <div className="relative flex-shrink-0">
                    <span className="absolute -inset-1 rounded-full bg-primary-400 opacity-60 animate-ping"></span>
                    <div className="relative bg-gradient-to-br from-primary-500 to-primary-600 p-2.5 md:p-3 rounded-full text-white shadow-lg">
                      <MessageCircle size={20} fill="currentColor" className="text-white/90 md:w-[22px] md:h-[22px]" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 group-hover:text-primary-500 transition-colors">Reserva Online</p>
                    <div className="flex flex-col leading-none">
                       <span className="text-xs md:text-sm font-bold text-slate-900 truncate">Primera consulta</span>
                       <span className="text-sm md:text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">GRATUITA</span>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-secondary-50 flex items-center justify-center text-secondary-400 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                     <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </motion.a>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;