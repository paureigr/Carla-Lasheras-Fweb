import React from 'react';
import { EDUCATION, EXPERIENCE, VOLUNTEER, LANGUAGES } from '../constants';
import { GraduationCap, Briefcase, HeartHandshake, Languages } from 'lucide-react';

const SectionHeader: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 bg-primary-100 rounded-lg text-primary-700">
      {icon}
    </div>
    <h3 className="text-2xl font-serif font-bold text-slate-800">{title}</h3>
  </div>
);

const TimelineItem: React.FC<{ 
  title: string; 
  subtitle: string; 
  date: string; 
  details?: string[] 
}> = ({ title, subtitle, date, details }) => (
  <div className="relative pl-8 pb-8 border-l-2 border-slate-200 last:border-0 last:pb-0">
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-white"></div>
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
      <h4 className="text-lg font-bold text-slate-900">{title}</h4>
      <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full w-fit mt-1 sm:mt-0">{date}</span>
    </div>
    <p className="text-slate-600 font-medium mb-2">{subtitle}</p>
    {details && details.length > 0 && (
      <ul className="list-disc list-inside space-y-1 mt-2">
        {details.map((detail, idx) => (
          <li key={idx} className="text-slate-500 text-sm leading-relaxed">{detail}</li>
        ))}
      </ul>
    )}
  </div>
);

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Curriculum Vitae</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-serif text-slate-900">Formación y Trayectoria</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Education & Volunteering */}
          <div className="space-y-12">
            <div>
              <SectionHeader icon={<GraduationCap size={24} />} title="Formación Académica" />
              <div className="bg-slate-50 p-8 rounded-3xl">
                {EDUCATION.map((edu) => (
                  <TimelineItem 
                    key={edu.id}
                    title={edu.title}
                    subtitle={edu.institution}
                    date={edu.period}
                    details={edu.description}
                  />
                ))}
              </div>
            </div>

            <div>
              <SectionHeader icon={<HeartHandshake size={24} />} title="Voluntariado" />
              <div className="bg-slate-50 p-8 rounded-3xl">
                {VOLUNTEER.map((vol) => (
                  <TimelineItem 
                    key={vol.id}
                    title={vol.title}
                    subtitle={vol.institution}
                    date={vol.period}
                    details={vol.description}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Work & Languages */}
          <div className="space-y-12">
            <div>
              <SectionHeader icon={<Briefcase size={24} />} title="Experiencia Profesional" />
              <div className="bg-slate-50 p-8 rounded-3xl">
                {EXPERIENCE.map((exp) => (
                  <TimelineItem 
                    key={exp.id}
                    title={exp.title}
                    subtitle={exp.institution}
                    date={exp.period}
                    details={exp.description}
                  />
                ))}
              </div>
            </div>

            <div>
              <SectionHeader icon={<Languages size={24} />} title="Idiomas" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {LANGUAGES.map((lang, idx) => (
                  <div key={idx} className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-100 hover:border-primary-200 transition-colors">
                    <p className="font-bold text-slate-900 text-lg">{lang.language}</p>
                    <p className="text-primary-600 text-sm font-medium mt-1">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Resume;