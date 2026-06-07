import { motion } from 'motion/react';
import { Leaf, Users, HeartHandshake, Smile, BookOpen, Shield, Globe2, TrendingUp, HandHeart, TreePine } from 'lucide-react';
import React from 'react';

import comedorImg from '../assets/images/comedor_comunitario_1780496378859.png';
import educacionImg from '../assets/images/impact_education_children_1780322349172.png';
import bienestarImg from '../assets/images/impact_medical_health_1780322246773.png';
import medioAmbienteImg from '../assets/images/sostenibilidad_selva_1780496316775.png';
import liderazgoImg from '../assets/images/derechos_humanos_asamblea_1780496750114.png';
import alianzasImg from '../assets/images/impact_boat_supplies_1780322365976.png';
import niñosImg from '../assets/images/obra_social_ninos_1780496330564.png';

export default function Impact() {
  const impactAreas = [
    {
      id: "seguridad-alimentaria",
      title: "Seguridad Alimentaria",
      icon: <img src="https://cdn-icons-png.flaticon.com/128/3444/3444393.png" className="w-8 h-8 filter invert" alt="Foods" />,
      image: comedorImg,
      items: [
        "Restaurante Comunitario Corazones Felices",
        "Entrega de alimentos",
        "Nutrición infantil",
        "Atención a familias vulnerables",
        "Niños compartiendo alimentos en espacios seguros"
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      id: "educacion-formacion",
      title: "Educación y Formación",
      icon: <BookOpen className="w-8 h-8 text-white" />,
      image: educacionImg,
      items: [
        "Escuela Dominical Todos Somos Uno",
        "Refuerzo escolar",
        "Formación en valores",
        "Inclusión educativa",
        "Desarrollo de liderazgo juvenil"
      ],
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: "bienestar-social",
      title: "Bienestar Social y Comunitario",
      icon: <HeartHandshake className="w-8 h-8 text-white" />,
      image: bienestarImg,
      items: [
        "Atención integral a población vulnerable",
        "Procesos de inclusión social",
        "Construcción de tejido comunitario",
        "Fortalecimiento familiar",
        "Desarrollo humano sostenible"
      ],
      color: "from-rose-500 to-pink-500"
    },
    {
      id: "medio-ambiente",
      title: "Medio Ambiente y Sostenibilidad",
      icon: <TreePine className="w-8 h-8 text-white" />,
      image: medioAmbienteImg,
      items: [
        "Conservación de ecosistemas",
        "Protección de biodiversidad",
        "Educación ambiental",
        "Desarrollo territorial sostenible",
        "Adaptación al cambio climático"
      ],
      color: "from-emerald-500 to-green-600"
    },
    {
      id: "fortalecimiento",
      title: "Fortalecimiento Comunitario",
      icon: <Users className="w-8 h-8 text-white" />,
      image: liderazgoImg,
      items: [
        "Liderazgo social",
        "Participación ciudadana",
        "Construcción de paz",
        "Gobernanza territorial",
        "Desarrollo de capacidades locales"
      ],
      color: "from-amber-500 to-yellow-600"
    },
    {
      id: "cooperacion",
      title: "Cooperación y Alianzas",
      icon: <Globe2 className="w-8 h-8 text-white" />,
      image: alianzasImg,
      items: [
        "Cooperación internacional",
        "Alianzas estratégicas",
        "Gestión de proyectos",
        "Redes de impacto social",
        "Desarrollo institucional"
      ],
      color: "from-cyan-500 to-blue-600"
    }
  ];

  const dashboardMetrics = [
    { label: "Niños beneficiados", value: "3,500+", delay: 0.1 },
    { label: "Familias impactadas", value: "1,200", delay: 0.2 },
    { label: "Programas ejecutados", value: "24", delay: 0.3 },
    { label: "Comunidades acompañadas", value: "45", delay: 0.4 },
    { label: "Voluntarios vinculados", value: "350", delay: 0.5 },
    { label: "Alianzas estratégicas", value: "18", delay: 0.6 },
    { label: "Proyectos gestionados", value: "15", delay: 0.7 },
    { label: "Territorios fortalecidos", value: "8", delay: 0.8 },
  ];

  return (
    <div className="w-full pt-16 bg-[#0a0a0a]">
      
      {/* HEADER CINEMATIC HERO */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Pacífico Colombiano Aéreo" 
            className="w-full h-full object-cover scale-105 animate-[slow-pan_30s_linear_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8"
           >
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-white/80 text-xs font-semibold uppercase tracking-widest">Reporte de Impacto Social</span>
           </motion.div>
           
           <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2, duration: 1 }}
             className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 uppercase tracking-tight"
           >
             Impacto que<br className="hidden md:block"/> Transforma Vidas
           </motion.h1>
           
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4, duration: 1 }}
             className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed"
           >
             "Construyendo oportunidades, fortaleciendo comunidades y sembrando esperanza en el Pacífico colombiano."
           </motion.p>
        </div>
      </section>

      {/* DASHBOARD - IMPACT METRICS */}
      <section className="py-20 relative z-20 bg-[#0a0a0a] mt-[-5vh]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center mb-16 text-center">
               <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-2">Indicadores Clave</h2>
               <h3 className="text-3xl md:text-4xl font-display text-white mb-6">Métricas de Transformación</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
               {dashboardMetrics.map((metric, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: metric.delay }}
                    className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden group hover:border-emerald-500/50 transition-colors duration-500"
                  >
                     <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                     <div className="relative z-10 flex flex-col items-center text-center">
                        <span className="text-4xl md:text-5xl font-display font-light text-white mb-2">{metric.value}</span>
                        <span className="text-xs md:text-sm text-white/50 uppercase tracking-wider font-semibold">{metric.label}</span>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* SOCIAL IMPACT AREAS */}
      <section className="py-24 bg-[#111]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
               <h2 className="text-4xl md:text-6xl font-display text-white mb-6">Áreas de Impacto</h2>
               <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-32">
               {impactAreas.map((area, idx) => (
                 <div key={area.id} className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
                    <motion.div 
                      initial={{ opacity: 0, x: idx % 2 !== 0 ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="w-full lg:w-1/2"
                    >
                       <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group">
                          <img src={area.image} alt={area.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                          <div className={`absolute inset-0 bg-gradient-to-tr ${area.color} mix-blend-overlay opacity-60`}></div>
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80"></div>
                          
                          <div className="absolute bottom-8 left-8 right-8">
                             <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg mb-4">
                               {area.icon}
                             </div>
                          </div>
                       </div>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, x: idx % 2 !== 0 ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="w-full lg:w-1/2 space-y-8"
                    >
                       <h3 className={`text-3xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r ${area.color}`}>
                         {area.title}
                       </h3>
                       
                       <ul className="space-y-4">
                          {area.items.map((item, i) => (
                             <li key={i} className="flex items-start gap-4">
                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                                <span className="text-lg text-white/80 font-light">{item}</span>
                             </li>
                          ))}
                       </ul>
                    </motion.div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* HUMAN STORIES */}
      <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
         <div className="absolute inset-0 z-0">
            <img src={niñosImg} className="w-full h-full object-cover opacity-10" alt="Historias" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
         </div>
         
         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-4">Historias que Inspiran</h2>
            <h3 className="text-4xl md:text-6xl font-display font-light mb-16">
              Escenas de <span className="font-bold">Transformación</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                 { title: "Niños accediendo a educación", img: educacionImg },
                 { title: "Familias mejorando su calidad de vida", img: comedorImg },
                 { title: "Líderes impulsando el cambio", img: liderazgoImg },
               ].map((story, idx) => (
                  <div key={idx} className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer">
                     <img src={story.img} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                     <div className="absolute bottom-0 left-0 p-8 text-left text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h4 className="text-2xl font-display font-bold mb-2">{story.title}</h4>
                        <div className="w-8 h-1 bg-emerald-500"></div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* CLOSING MESSAGE */}
      <section className="py-40 bg-gradient-to-b from-[#0a0a0a] to-[#041a0e] text-center px-4">
         <div className="max-w-4xl mx-auto">
            <HandHeart className="w-16 h-16 text-emerald-500 mx-auto mb-10 opacity-80" />
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-display font-light text-white leading-tight mb-12">
              "Cada acción cuenta.<br/> Cada alianza transforma."
            </h2>
            <p className="text-xl md:text-2xl text-emerald-400 font-light tracking-wide">
              Cada comunidad fortalecida es un paso hacia un Pacífico más justo, sostenible e inclusivo.
            </p>
         </div>
      </section>

    </div>
  );
}

