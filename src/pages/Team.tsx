import { motion } from 'motion/react';
import React from 'react';
import { Mail, Linkedin } from 'lucide-react';

export default function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Jesus Herney Murillo",
      role: "Presidente",
      bio: "Lidera la visión estratégica y la misión de la Fundación Selva Pacífico, transformando realidades y construyendo futuro en las comunidades.",
      image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "César Augusto Hurtado Alomía",
      role: "Dirección Financiera y Contable",
      bio: "Ingeniero Industrial y Mag. en Gerencia de Proyectos. Experto financiero y en estructuración de proyectos del SGR y sector público.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "José Ramon Castillo",
      role: "Dirección Proyectos y Gestión Territorial",
      bio: "Licenciado en Administración Educativa. Magíster en Paz, Desarrollo y Comunidad. Espacio Nacional de Consulta Previa (Min. Interior).",
      image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      name: "Rafael Torres Hurtado",
      role: "Dirección Relaciones y Cooperación Internacional",
      bio: "Contador Público encargado de articular esfuerzos y establecer alianzas estratégicas internacionales y relaciones interinstitucionales para el desarrollo.",
      image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      name: "Yorleni Murillo Torres",
      role: "Dirección Diseño y Planeación Territorial",
      bio: "Arquitecta, Diseñadora CAD y Modeladora de Gráficos 3D, fundamental para la visualización y estructuración de nuestras intervenciones en el territorio.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      name: "Javier Ramírez Pérez",
      role: "Dir. Comunicaciones e Innovación Tecnológica",
      bio: "Técnico en Diseño gráfico y publicidad. Experto en branding e identidad visual. Especialista en comunicación estratégica y transformación digital.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 7,
      name: "Rober Angulo Olave",
      role: "Dirección Administrativa",
      bio: "Administrador de Empresas con desarrollo en habilidades Gerenciales y orientación en Programas de Formación SENA para nuestra organización.",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 8,
      name: "Keni David Murillo Caicedo",
      role: "Coord. Bienestar Social y D. Comunitario",
      bio: "Trabajador Social. Especialista en inclusión social, bienestar integral y resolución de conflictos. Promotor de la participación y construcción de paz.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1">
        <section className="py-20 bg-[#0E5C3D] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold mb-6"
            >
              Equipo Interdisciplinario
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl max-w-3xl mx-auto text-white/90 font-light"
            >
              Conoce al grupo de profesionales apasionados que hacen posible nuestra misión de transformar el Pacífico colombiano.
            </motion.p>
          </div>
        </section>

        <section className="py-24 relative bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[4/5] w-full bg-gray-100 relative overflow-hidden">
                     <img 
                       src={member.image} 
                       alt={`Foto de ${member.name}`}
                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                     <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                        <a href="#" className="bg-white/20 hover:bg-[#F4B942] backdrop-blur-md p-2 rounded-full text-white transition-colors">
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="bg-white/20 hover:bg-[#F4B942] backdrop-blur-md p-2 rounded-full text-white transition-colors">
                          <Mail className="w-5 h-5" />
                        </a>
                     </div>
                  </div>
                  <div className="p-6 text-center flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-sm font-semibold text-[#0E5C3D] uppercase tracking-wider mb-4 block">{member.role}</p>
                    <p className="text-gray-600 text-sm font-light flex-1">
                      {member.bio}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
