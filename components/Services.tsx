import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">¿Cómo puedo ayudarte?</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-serif text-slate-900">Áreas de Intervención</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary-300 to-secondary-300 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id}
                className="group bg-secondary-50/50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-secondary-100 hover:border-primary-200 hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Decorative blob on hover */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary-100/50 rounded-full blur-2xl group-hover:bg-primary-200/60 transition-colors duration-500"></div>
                
                <div className="relative w-14 h-14 bg-white rounded-xl flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md border border-primary-50">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="relative text-xl font-semibold text-slate-900 mb-3 font-serif group-hover:text-primary-800 transition-colors">
                  {service.title}
                </h3>
                <p className="relative text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Banner with Image Background - Softened */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img 
                    src="https://images.unsplash.com/photo-1596464716127-f9a804e0647e?q=80&w=2070&auto=format&fit=crop" 
                    alt="Juguetes de madera educativos" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary-900/80 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/80 to-transparent"></div>
            </div>

            <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-serif text-white mb-4">¿Tienes dudas sobre qué tipo de terapia necesitas?</h3>
                    <p className="text-primary-100 text-lg font-light">
                        Cada persona y familia es un mundo. Contacta conmigo sin compromiso para evaluar tu situación y encontrar el mejor camino juntos.
                    </p>
                </div>
                <a 
                    href="#contact" 
                    className="whitespace-nowrap bg-white text-primary-700 hover:bg-secondary-50 font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                    Solicitar Información
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Services;