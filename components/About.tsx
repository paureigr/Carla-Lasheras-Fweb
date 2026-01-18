import React from 'react';
import { Quote, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Column */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-primary-100/50 rounded-3xl transform -rotate-3"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1618219944342-824e40a13285?q=80&w=2000&auto=format&fit=crop" 
                alt="Consulta de psicología tranquila, luminosa y acogedora" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/50 max-w-[200px] hidden md:block">
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-5 h-5 text-primary-500 fill-primary-500" />
                <span className="font-bold text-slate-800 text-sm">Trato Humano</span>
              </div>
              <p className="text-xs text-slate-600">Un espacio libre de juicios donde te sentirás escuchado.</p>
            </div>
          </div>

          {/* Text Column */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex justify-center mb-6 text-primary-300">
              <Quote size={48} />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6">
              Más que terapia, un <span className="text-primary-600">espacio seguro</span>
            </h2>
            
            <div className="prose prose-lg text-slate-600">
              <p className="text-lg leading-relaxed mb-6">
                Soy <span className="font-semibold text-primary-700">Carla Lasheras</span>, Psicóloga General Sanitaria. Mi vocación nace del deseo de entender y acompañar a las personas en sus procesos de cambio.
              </p>
              <p className="mb-6">
                Estoy motivada por enfocar mi trabajo en el ámbito de la <span className="font-medium text-slate-900">psicología clínica</span>, concretamente en la población infanto-juvenil. Entiendo la terapia como un trabajo en equipo, donde mi rol es proporcionar las herramientas necesarias para gestionar las emociones y superar las dificultades.
              </p>
              <p>
                Además de mi formación académica, mi experiencia como monitora en Cruz Roja y mi especialización en TEA me han permitido desarrollar una sensibilidad especial para adaptar la intervención a las necesidades únicas de cada niño y familia.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {['Empatía', 'Compromiso', 'Cercanía', 'Evidencia Científica'].map((value) => (
                <div key={value} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                  <span className="text-slate-700 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;