import { motion } from 'motion/react';
import { Award, Target, Landmark, Scale, ChevronRight } from 'lucide-react';

export default function Trajectory() {
  const experiences = [
    {
      icon: <Landmark className="w-8 h-8 text-white" />,
      title: "Experiencia con Entidades Nacionales",
      description: "Ejecución exitosa de contratos y alianzas estratégicas con instituciones gubernamentales clave en el desarrollo social, incluyendo el Instituto Colombiano de Bienestar Familiar (ICBF).",
      items: [
        "Programas de Primera Infancia y nutrición.",
        "Acompañamiento a comunidades vulnerables garantizado."
      ],
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1200",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Award className="w-8 h-8 text-white" />,
      title: "Convenios Universitarios",
      description: "Contratos ejecutados con la Universidad del Pacífico, desarrollando procesos educativos y comunitarios integrales dentro de Buenaventura.",
      items: [
        "Intervención social con base académica.",
        "Promoción cultural de saberes ancestrales con apoyo institucional."
      ],
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
      color: "from-emerald-500 to-green-600"
    },
    {
      icon: <Scale className="w-8 h-8 text-white" />,
      title: "Trabajo de Memoria y Paz",
      description: "Trabajo articulado en territorio con la Unidad de Búsqueda de Personas dadas por Desaparecidas (UBPD).",
      items: [
        "Procesos de memoria histórica y acompañamiento comunitario.",
        "Operación en el Cauca y el Valle del Cauca."
      ],
      image: "https://images.unsplash.com/photo-1469571433459-5dcd7cfa57c8?auto=format&fit=crop&q=80&w=1200",
      color: "from-amber-500 to-orange-600"
    },
    {
      icon: <Target className="w-8 h-8 text-white" />,
      title: "Presencia Territorial Directa",
      description: "Desarrollo logístico, tecnológico y cultural en campo, acompañando a organizaciones de base en ecosistemas complejos del Pacífico colombiano.",
      items: [
        "Centro metodológico para fortalecer redes locales.",
        "Ejecución ininterrumpida de ayuda comunitaria."
      ],
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
      color: "from-rose-500 to-pink-600"
    }
  ];

  return (
    <div className="w-full pt-16 bg-[#0a0a0a]">
      
      {/* HEADER CINEMATIC HERO */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490216781285-b9d99ee7008d?auto=format&fit=crop&q=80&w=2000" 
            alt="Trayectoria de la Fundación" 
            className="w-full h-full object-cover scale-105 animate-[slow-pan_30s_linear_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/60 to-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8"
           >
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-white/80 text-xs font-semibold uppercase tracking-widest">Nuestra Historia</span>
           </motion.div>
           
           <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2, duration: 1 }}
             className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight"
           >
             Trayectoria y Experiencia
           </motion.h1>
           
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4, duration: 1 }}
             className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed"
           >
             Un recorrido de compromiso, ejecución transparente y alianzas estratégicas para el beneficio de las comunidades del Pacífico.
           </motion.p>
        </div>
      </section>

      {/* EXPERIENCES TIMELINE / MODULES */}
      <section className="py-24 bg-[#111] relative z-20 mt-[-5vh] rounded-t-[3rem] border-t border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           
           <div className="space-y-32">
             {experiences.map((exp, idx) => (
               <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
                  <motion.div 
                    initial={{ opacity: 0, x: idx % 2 !== 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-1/2"
                  >
                     <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group">
                        <img src={exp.image} alt={exp.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0" />
                        <div className={`absolute inset-0 bg-gradient-to-tr ${exp.color} mix-blend-overlay opacity-40 group-hover:opacity-20 transition-opacity duration-1000`}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-1000"></div>
                        
                        <div className="absolute bottom-8 left-8 right-8">
                           <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg mb-4">
                             {exp.icon}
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
                     <h3 className={`text-3xl md:text-4xl lg:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r ${exp.color}`}>
                       {exp.title}
                     </h3>
                     
                     <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                        {exp.description}
                     </p>
                     
                     <ul className="space-y-4 pt-4">
                        {exp.items.map((item, i) => (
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

      {/* SEMBRANDO ESPERANZA */}
      <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-5" alt="Fondo" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-20">
              <span className="text-emerald-500 font-bold uppercase tracking-widest text-sm mb-4 block">Historias de Campo</span>
              <h2 className="text-4xl md:text-6xl font-display text-white mb-6">Sembrando Esperanza</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-emerald-800 mx-auto rounded-full"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Noticia 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/[0.02] rounded-3xl overflow-hidden border border-white/5 hover:border-emerald-500/30 transition-all duration-500 group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 opacity-60"></div>
                   <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" alt="Conectando con el territorio" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"/>
                   <span className="absolute top-6 left-6 z-20 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                     17 Junio, 2020
                   </span>
                </div>
                <div className="p-8 flex-1 flex flex-col relative z-20 -mt-8">
                  <h3 className="text-2xl font-display font-medium text-white mb-4 leading-tight group-hover:text-emerald-400 transition-colors">🌍 Conectando con el Territorio para una Transformación Social</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-8 flex-1">
                    La Fundación Selva Pacífico ha recorrido el territorio del Pacífico colombiano, conociendo de primera mano las realidades y desafíos que enfrentan las comunidades afrodescendientes, raizales y palenqueras...
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/40 font-medium">
                     <span className="truncate">fundacionselvapacifico@gmail.com</span>
                  </div>
                </div>
              </motion.div>

              {/* Noticia 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white/[0.02] rounded-3xl overflow-hidden border border-white/5 hover:border-emerald-500/30 transition-all duration-500 group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 opacity-60"></div>
                   <img src="https://images.unsplash.com/photo-1490216781285-b9d99ee7008d?auto=format&fit=crop&q=80&w=800" alt="Comunidad Bazán Bocana" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"/>
                   <span className="absolute top-6 left-6 z-20 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                     12 Junio, 2020
                   </span>
                </div>
                <div className="p-8 flex-1 flex flex-col relative z-20 -mt-8">
                  <h3 className="text-2xl font-display font-medium text-white mb-4 leading-tight group-hover:text-emerald-400 transition-colors">🌊 Un Compromiso con La comunidad de Bazán Bocana y Nuestros Mares</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-8 flex-1">
                    Desde nuestros inicios, la Fundación Selva Pacífico ha trabajado de la mano con la comunidad de La Bocana, Buenaventura, Valle del Cauca, investigando los efectos de la contaminación marina...
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/40 font-medium">
                     <span className="truncate">fundacionselvapacifico@gmail.com</span>
                     <span className="bg-white/5 px-3 py-1 rounded-full border border-white/10 shrink-0">1 comentario</span>
                  </div>
                </div>
              </motion.div>

              {/* Noticia 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white/[0.02] rounded-3xl overflow-hidden border border-white/5 hover:border-emerald-500/30 transition-all duration-500 group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 opacity-60"></div>
                   <img src="https://images.unsplash.com/photo-1473663675685-6101c7fbfaef?auto=format&fit=crop&q=80&w=800" alt="Visita Técnica en Suárez" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"/>
                   <span className="absolute top-6 left-6 z-20 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                     9 Junio, 2020
                   </span>
                </div>
                <div className="p-8 flex-1 flex flex-col relative z-20 -mt-8">
                  <h3 className="text-2xl font-display font-medium text-white mb-4 leading-tight group-hover:text-emerald-400 transition-colors">Visita Técnica en Suárez, Cauca: Viviendas para un Futuro Sostenible</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-8 flex-1">
                    La Fundación Selva Pacífico, en conjunto con personal diseñador y miembros de la comunidad, realizó una visita técnica en Suárez, Cauca, con el propósito de atender la urgente necesidad de vivienda...
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/40 font-medium">
                     <span className="truncate">fundacionselvapacifico@gmail.com</span>
                  </div>
                </div>
              </motion.div>

           </div>
        </div>
      </section>

    </div>
  );
}

