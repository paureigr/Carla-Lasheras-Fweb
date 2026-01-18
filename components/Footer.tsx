import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-serif font-bold text-slate-900">{PERSONAL_INFO.name}</h3>
          <p className="text-slate-500 text-sm">{PERSONAL_INFO.title} | {PERSONAL_INFO.collegiateNumber}</p>
        </div>

        <div className="flex items-center gap-6">
          <a 
            href="https://www.linkedin.com/in/carla-lasheras-li%C3%A9banas-672b862b1/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-blue-700 hover:border-blue-200 transition-all shadow-sm"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>

        <div className="text-center md:text-right text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Carla Lasheras.</p>
          <p>Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;