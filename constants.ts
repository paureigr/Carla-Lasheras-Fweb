import { Brain, Heart, Users, GraduationCap, Briefcase, HandHeart, Baby } from 'lucide-react';
import { ExperienceItem, ServiceItem } from './types';

export const PERSONAL_INFO = {
  name: "Carla Lasheras",
  title: "Psicóloga General Sanitaria",
  collegiateNumber: "CV19648",
  phone: "+34 653 639 408",
  location: "Alcoy / Alicante",
  email: "contacto@carlalasheras.com", // Placeholder based on name
  about: "Psicóloga General Sanitaria motivada por enfocar mi trabajo en el ámbito de la psicología clínica, concretamente en población infanto-juvenil. Mi objetivo es proporcionar un espacio seguro y de apoyo para el desarrollo emocional y personal.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: "Psicología Infanto-Juvenil",
    description: "Evaluación e intervención en problemas emocionales y conductuales en niños y adolescentes.",
    icon: Baby
  },
  {
    id: 's2',
    title: "Especialista en TEA",
    description: "Intervención especializada en Trastorno del Espectro Autista, estrategias de evaluación y apoyo.",
    icon: Brain
  },
  {
    id: 's3',
    title: "Orientación Familiar",
    description: "Acompañamiento y pautas para familias, fomentando un entorno de crecimiento positivo.",
    icon: Users
  },
  {
    id: 's4',
    title: "Terapia Adultos",
    description: "Atención psicológica individual para adultos, gestión de ansiedad y bienestar emocional.",
    icon: Heart
  }
];

export const EDUCATION: ExperienceItem[] = [
  {
    id: 'e1',
    title: "Máster en Psicología General Sanitaria",
    institution: "Universidad de Valencia",
    period: "2023 - 2025",
    type: 'education'
  },
  {
    id: 'e2',
    title: "Grado en Psicología",
    institution: "Universidad Miguel Hernández de Elche (UMH)",
    period: "2019 - 2023",
    type: 'education'
  },
  {
    id: 'e3',
    title: "Curso Especialista en TEA",
    institution: "Asoc. Española de Psicología Sanitaria (AEPSIS)",
    period: "Formación Adicional",
    description: ["Adquisición de estrategias de evaluación e intervención en TEA en el ámbito clínico."],
    type: 'education'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'w1',
    title: "Psicóloga Sanitaria",
    institution: "Consulta Privada",
    period: "07/2025 - Actualidad",
    description: [
      "Atención psicológica individual en población adulta e infanto-juvenil con TEA.",
      "Orientación y apoyo familiar."
    ],
    type: 'work'
  },
  {
    id: 'w2',
    title: "Orientadora Laboral",
    institution: "Foro de Empleo de Almansa",
    period: "2020 - 2023",
    description: [
      "Orientadora de Currículum Vitae.",
      "Entrevistas de selección y atención al stand de la UMH."
    ],
    type: 'work'
  }
];

export const VOLUNTEER: ExperienceItem[] = [
  {
    id: 'v1',
    title: "Monitora",
    institution: "Cruz Roja",
    period: "02/2022 - 09/2023",
    description: [
      "Promoción del éxito escolar en niños y niñas en riesgo de exclusión social y TEA."
    ],
    type: 'volunteer'
  }
];

export const LANGUAGES = [
  { language: "Castellano", level: "Nativo" },
  { language: "Valencià", level: "Nivell C1 (JQCV)" },
  { language: "Inglés", level: "Nivel B1 (Cambridge)" }
];