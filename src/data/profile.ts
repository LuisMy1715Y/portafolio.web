export interface Profile {
  name: string;
  initials: string;
  role: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  cv: string;
  availability: string;
  photo: string;
  about: string;
}

export const profile: Profile = {
  name: "Luis Miguel Hernández",
  initials: "LH",
  role: "Desarrollador FullStack",
  headline: "Construyo interfaces web claras",
  headlineAccent: "y las APIs que las respaldan.",
  intro: "Medellín · Ingeniería de Software",
  location: "Medellín, Colombia",
  email: "hernandezsuarezluismiguel@gmail.com",
  linkedin: "https://www.linkedin.com/in/luismy1517y/",
  github: "https://github.com/LuisMy1715Y",
  cv: "https://cv-one-gilt.vercel.app/",
  availability: "Abierto a oportunidades como desarrollador",
  photo: "/hero.png",
  about:
    "Soy Luis Miguel Hernández, LuisMi para muchos. Empecé depurando e implementando asistentes de IA, integrando APIs REST y probando cada cambio antes de entregarlo. Hoy trabajo como desarrollador FullStack: diseño y mantengo bases de datos, construyo interfaces con React, Next.js y TypeScript, y APIs con NestJS. He trabajado en una plataforma de ventas, pedidos y logística, y en un sistema para inmobiliarias. Estudio Ingeniería de Software en la I.U. Pascual Bravo.",
};
