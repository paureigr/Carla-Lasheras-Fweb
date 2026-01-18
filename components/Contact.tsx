import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Phone, MapPin, Mail, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#2d1b4e] text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary-500 rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <span className="text-primary-300 font-semibold tracking-wider uppercase text-sm">Contacto</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-serif font-bold mb-4 text-white">Hablemos</h2>
              <p className="text-primary-100/80 text-lg leading-relaxed">
                Dar el primer paso es lo más importante. Ponte en contacto conmigo para resolver tus dudas o agendar una cita.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 backdrop-blur-sm">
                <div className="bg-primary-500/20 p-3 rounded-full text-primary-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-primary-200 uppercase tracking-wider">Teléfono</h4>
                  <a href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`} className="text-xl font-bold hover:text-primary-300 transition-colors block">
                    {PERSONAL_INFO.phone}
                  </a>
                  <p className="text-xs text-primary-200/60 mt-1">También atiendo WhatsApp</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 backdrop-blur-sm">
                <div className="bg-primary-500/20 p-3 rounded-full text-primary-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-primary-200 uppercase tracking-wider">Email</h4>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-lg md:text-xl font-bold hover:text-primary-300 transition-colors block break-all">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 backdrop-blur-sm">
                <div className="bg-primary-500/20 p-3 rounded-full text-primary-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-primary-200 uppercase tracking-wider">Ubicación</h4>
                  <p className="text-lg md:text-xl font-bold">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Form */}
          <div className="bg-white text-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl border border-primary-100">
            <h3 className="text-2xl font-serif font-bold mb-6 text-primary-900">Envíame un mensaje</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Nombre</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-xl bg-secondary-50/50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="Tu nombre" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700">Teléfono</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 rounded-xl bg-secondary-50/50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="Tu teléfono" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
                <input type="email" id="email" className="w-full px-4 py-3 rounded-xl bg-secondary-50/50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="tu@email.com" />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Mensaje</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl bg-secondary-50/50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="¿En qué puedo ayudarte?"></textarea>
              </div>

              <button type="submit" className="w-full bg-primary-600 text-white font-bold py-4 rounded-xl hover:bg-primary-700 transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-primary-500/30">
                Enviar Mensaje
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-xs text-center text-slate-400 mt-4">
                *Tus datos serán tratados con estricta confidencialidad.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;