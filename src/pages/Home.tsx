import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Heart, Users, LineChart, Globe, Leaf, BookOpen, HeartPulse, Building, Sprout, ArrowUpRight, ShieldCheck, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import bannerSelvaPacifico from '../assets/images/banner selva pacifico.png';
import campanaNinos from '../assets/images/campañaniños.png';
import bannerImg from '../assets/images/banner-2048x270.webp';
import selvaPacifico1Img from '../assets/images/selva pacifico (1).webp';

import regeneratedImage1 from '../assets/images/regenerated_image_1780272716952.webp';
import odsImage from '../assets/images/ODS.png';

const impactAreas = [
  { icon: <Leaf className="w-8 h-8" />, title: "Protección Ambiental", desc: "Conservación de nuestra biodiversidad y educación ecológica." },
  { icon: <BookOpen className="w-8 h-8" />, title: "Educación Integral", desc: "Reduciendo brechas académicas y tecnológicas en el territorio." },
  { icon: <HeartPulse className="w-8 h-8" />, title: "Salud y Bienestar", desc: "Prevención, atención básica y promoción de hábitos saludables." },
  { icon: <Sprout className="w-8 h-8" />, title: "Seguridad Alimentaria", desc: "Nutrición para la primera infancia y soberanía alimentaria comunitaria." },
  { icon: <Users className="w-8 h-8" />, title: "Cuidado al Adulto Mayor", desc: "Dignificando la vejez con acompañamiento y programas de salud integrales." },
  { icon: <Building className="w-8 h-8" />, title: "Desarrollo Comunitario", desc: "Infraestructura social y proyectos de emprendimiento sostenible." },
];

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  
  return (
    <div className="w-full bg-[#f8fafc] font-sans selection:bg-[#0077B6] selection:text-white overflow-x-hidden">
      {/* INTRO IMAGE FOR HOME */}
      <section className="w-full bg-white">
          <img 
            src={selvaPacifico1Img} 
            alt="Selva Pacífico 1" 
            className="w-full h-auto object-contain block max-w-[2048px] mx-auto"
          />
      </section>

      {/* HERO SECTION - CINEMATIC */}
      <section className="relative min-h-screen py-32 lg:py-40 flex items-center justify-center overflow-hidden bg-black">
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Selva y comunidades del Pacífico" 
            className="w-full h-full object-cover object-center opacity-70"
          />
          {/* Subtle gradient overlay for luxury feel */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-[#0E5C3D]/40 to-black/30 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-white pt-20" style={{ marginTop: '-160px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
               <div className="h-px bg-[#F4B942] w-12"></div>
               <span className="text-[#F4B942] font-semibold tracking-widest uppercase text-sm font-display">FUNDACIÓN SELVA PACÍFICO</span>
            </div>
            
            <h1 
              className="text-3xl md:text-4xl lg:text-5xl font-display font-medium leading-[1.1] mb-6 tracking-tight text-white"
            >
              Transformando Comunidades.<br />
              <span className="text-[#F4B942] font-serif italic pr-2">Protegiendo Cultura</span><br />
              Construyendo Futuro.
            </h1>
            
            <p className="text-base md:text-xl text-gray-200 mb-8 font-light max-w-2xl leading-relaxed">
              Empoderamos comunidades Afrocolombianas, Raizales y Palenqueras a través de la educación, sostenibilidad y la innovación social.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <Link 
                to="/donar" 
                className="bg-[#0077B6] hover:bg-[#005f92] text-white px-8 py-4 rounded-none font-medium transition-all flex items-center justify-center gap-3 text-lg group"
              >
                Donate Now <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
              <Link 
                to="/voluntariado" 
                className="bg-transparent border border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-none font-medium transition-all flex items-center justify-center gap-3 text-lg group"
              >
                Become a Volunteer <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="mt-12 w-screen max-w-none relative left-1/2 -translate-x-1/2 flex justify-center"
            >
              <img 
                src={bannerSelvaPacifico} 
                alt="Banner Selva Pacífico" 
                className="w-full h-auto object-cover object-center drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* IMPACT STATISTICS */}
      <section className="bg-[#0E5C3D] py-16 text-white border-b-4 border-[#F4B942] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center md:text-left divide-x divide-white/10 md:divide-x-0">
             {[
               { num: "50+", label: "Proyectos Activos" },
               { num: "500+", label: "Familias Impactadas" },
               { num: "100+", label: "Voluntarios" },
               { num: "20+", label: "Comunidades" }
             ].map((stat, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="px-4 md:px-0 md:border-l border-white/20 md:pl-8"
               >
                 <h3 className="text-4xl md:text-6xl font-display font-light text-[#F4B942] mb-1">{stat.num}</h3>
                 <p className="text-sm md:text-base text-white/80 uppercase tracking-widest font-medium">{stat.label}</p>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* STRATEGIC IMPACT AREAS */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 md:flex justify-between items-end">
            <div className="max-w-2xl">
              <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-sm mb-3 block">Nuestros Pilares</span>
              <h2 className="text-4xl md:text-5xl font-display text-gray-900 leading-tight">
                Áreas Estratégicas de Impacto Integral
              </h2>
            </div>
            <Link to="/programas" className="hidden md:flex items-center gap-2 text-[#0077B6] font-semibold hover:text-[#0E5C3D] transition-colors group">
              Ver todos los programas <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactAreas.map((area, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-[#f8fafc] hover:bg-white border border-gray-100 hover:border-[#0E5C3D]/20 rounded-none transition-all duration-300 hover:shadow-2xl hover:shadow-[#0E5C3D]/5"
              >
                <div className="w-16 h-16 bg-[#0E5C3D]/5 group-hover:bg-[#0E5C3D] text-[#0E5C3D] group-hover:text-white rounded-full flex items-center justify-center mb-6 transition-colors duration-300">
                  {area.icon}
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed font-light">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL STORIES / EMOTIONAL STORYTELLING */}
      <section className="py-32 bg-[#83be8f] text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="lg:w-1/2">
                <span className="text-[#F4B942] font-semibold uppercase tracking-widest text-sm mb-3 block">Historias Reales</span>
                <h2 className="text-4xl md:text-5xl lg:text-5xl font-display leading-[1.2] mb-8 font-light">
                  "La fundación no solo nos trajo libros, nos devolvió el derecho a soñar."
                </h2>
                <p className="text-lg text-[#0a0a0a] font-light leading-relaxed mb-8">
                  En el corazón de nuestras comunidades, el cambio no se mide en números, sino en historias de resiliencia, recuperación de la memoria histórica y familias empoderadas construyendo su propio futuro sostenible.
                </p>
                <button className="flex items-center gap-3 text-[#1c402d] font-medium border-b border-[#F4B942] pb-1 hover:text-[#1c402d] transition-colors group">
                  Leer historias de impacto <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
             </div>
             
             <div className="lg:w-1/2 relative">
                <div className="relative overflow-hidden group">
                   <img 
                     src={campanaNinos} 
                     alt="Campaña Niños" 
                     className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-1000 bg-black/5 rounded-2xl"
                   />
                </div>
                {/* Accent elements */}
                <div className="absolute -top-8 -right-8 w-64 h-64 border border-[#F4B942]/30 -z-10 rounded-2xl"></div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#0077B6] -z-10 rounded-2xl"></div>
             </div>
           </div>
        </div>
      </section>

      {/* SDGS SECTION */}
      <section className="py-24 bg-white border-b border-gray-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-sm mb-3 block">Agenda 2030</span>
            <h2 className="text-3xl md:text-5xl font-display text-gray-900 mb-6">Comprometidos con los ODS</h2>
            <p className="max-w-2xl mx-auto text-gray-600 mb-16 text-lg font-light">
              Nuestras estrategias están diseñadas bajo los más altos estándares internaciones para impactar los Objetivos de Desarrollo Sostenible directamente en el territorio.
            </p>
            
            <div className="w-screen max-w-none relative left-1/2 -translate-x-1/2 mt-12 bg-white flex justify-center">
              <img 
                src={odsImage} 
                alt="Objetivos de Desarrollo Sostenible" 
                className="w-full h-auto object-cover object-center drop-shadow-md"
              />
            </div>
         </div>
      </section>

      {/* PARTNERS & ALLIANCES */}
      <section className="py-24 bg-[#f8fafc]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="max-w-4xl mx-auto">
             <div className="text-center mb-16">
               <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-sm mb-3 block">Red Estratégica</span>
               <h2 className="text-3xl md:text-5xl font-display text-gray-900 mb-6">Aliados y Cooperación Institucional</h2>
               <p className="text-lg text-gray-600 font-light mb-6">
                 La Fundación Selva Pacífico ha consolidado una importante red de aliados estratégicos a nivel comunitario, institucional, académico, empresarial y de cooperación, que le permiten fortalecer su capacidad de gestión, formulación y ejecución de proyectos con impacto social, ambiental, educativo y comunitario en el Pacífico colombiano.
               </p>
               <p className="text-lg text-gray-600 font-light">
                  A través de estas alianzas, la Fundación promueve iniciativas orientadas al desarrollo sostenible, la protección de la biodiversidad, el fortalecimiento organizacional, la atención a poblaciones vulnerables y la generación de oportunidades para comunidades afrodescendientes, raizales, palenqueras, indígenas y campesinas.
               </p>
             </div>

             <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 mb-12">
               <h3 className="text-2xl font-display text-gray-900 mb-6 border-b border-gray-100 pb-4">Principales Aliados Institucionales</h3>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 font-light">
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Instituto Colombiano de Bienestar Familiar (ICBF)</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Unidad de Búsqueda de Personas dadas por Desaparecidas (UBPD)</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Universidad del Pacífico</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Onward Internacional</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Fundación Social Comunitaria Ven a Mí</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Fundación El Despertar de las Leonas</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Organizaciones de base comunitaria, consejos comunitarios, asociaciones productivas y líderes territoriales del Pacífico colombiano.</li>
                 <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Entidades públicas municipales, departamentales y nacionales comprometidas con el desarrollo territorial.</li>
                 <li className="flex gap-3 md:col-span-2"><ShieldCheck className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" /> Empresas privadas y organizaciones de responsabilidad social empresarial interesadas en la generación de impacto social y ambiental.</li>
               </ul>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <div>
                   <h3 className="text-2xl font-display text-gray-900 mb-6">Cooperación y Articulación</h3>
                   <p className="text-gray-600 font-light mb-6">La Fundación Selva Pacífico participa activamente en espacios de articulación y cooperación para:</p>
                   <ul className="space-y-3 text-gray-600 font-light">
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Formulación y ejecución de proyectos sociales.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Desarrollo comunitario y fortalecimiento organizacional.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Seguridad alimentaria y nutricional.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Educación y formación para el desarrollo humano.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Protección ambiental y conservación de ecosistemas estratégicos.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Vivienda sostenible y adaptación al cambio climático.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Emprendimiento, innovación y generación de ingresos.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Atención integral a la primera infancia.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#0E5C3D]" /> Construcción de paz, memoria histórica y fortalecimiento del tejido social.</li>
                   </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-display text-gray-900 mb-6">Proyección Nacional e Internacional</h3>
                   <p className="text-gray-600 font-light mb-6">
                     Como parte de su estrategia de crecimiento institucional, la Fundación Selva Pacífico impulsa procesos de internacionalización mediante la participación en encuentros, giras técnicas y escenarios de cooperación internacional, fortaleciendo relaciones con organizaciones, agencias y entidades que contribuyen al desarrollo de iniciativas de alto impacto para las comunidades del Pacífico colombiano.
                   </p>
                   <p className="text-gray-600 font-light">
                     Estas alianzas reflejan el compromiso de la Fundación Selva Pacífico con la construcción de territorios más inclusivos, sostenibles y prósperos, trabajando bajo los principios de transparencia, responsabilidad, trabajo en equipo, creatividad, biodiversidad, espiritualidad y servicio a la comunidad.
                   </p>
                </div>
             </div>
           </div>
         </div>
      </section>
      
      {/* CAMPUS VIRTUAL CTA */}
      <section className="py-24 bg-brand-green/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-brand-green/10 flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
                 <div className="inline-flex items-center gap-2 text-brand-green font-bold uppercase tracking-widest text-sm mb-4">
                    <GraduationCap className="w-5 h-5" /> Educación Online
                 </div>
                 <h2 className="text-3xl md:text-5xl font-display text-brand-blue mb-6">Campus Virtual</h2>
                 <p className="text-lg text-gray-600 font-light mb-8">
                   Encuentra todos nuestros programas formativos, maestrías de CEUPE con titulación internacional y certificaciones de TALEH en una sola plataforma. Explora el catálogo completo, accede a nuestro centro de idiomas y aplica a convocatorias de becas.
                 </p>
                 <div>
                   <Link to="/campus-virtual" className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-[#124b26] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-md hover:shadow-lg">
                     Ir al Campus Virtual <ArrowRight className="w-5 h-5" />
                   </Link>
                 </div>
              </div>
              <div className="lg:w-1/2 relative bg-[#F3F4F6] min-h-[300px]">
                 <img 
                   src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1000" 
                   alt="Campus Virtual Selva Pacífico" 
                   className="absolute inset-0 w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent"></div>
              </div>
           </div>
        </div>
      </section>

      {/* TRANSPARENCY & REPORTS */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-12 items-center justify-between">
            <div className="md:w-1/2">
               <h2 className="text-3xl md:text-4xl font-display text-gray-900 mb-6">Transparencia y Gobernanza</h2>
               <p className="text-lg text-gray-600 font-light mb-8">
                 Creemos que la confianza es la base del impacto duradero. Operamos con estándares internacionales de transparencia financiera y rendición de cuentas.
               </p>
               <div className="flex flex-col gap-4">
                  <a href="#" className="flex items-center justify-between p-4 bg-gray-50 hover:bg-[#0077B6]/5 border border-gray-200 hover:border-[#0077B6] transition-colors group">
                    <span className="font-medium text-gray-900">Reporte de Impacto Anual 2024</span>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-[#0077B6]" />
                  </a>
                  <a href="#" className="flex items-center justify-between p-4 bg-gray-50 hover:bg-[#0077B6]/5 border border-gray-200 hover:border-[#0077B6] transition-colors group">
                    <span className="font-medium text-gray-900">Estados Financieros Auditados</span>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-[#0077B6]" />
                  </a>
               </div>
            </div>
         </div>
      </section>

      {/* VIDEO DOCUMENTARY */}
      <section className="py-24 bg-[#082A14] relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-[#0077B6] rounded-full blur-[150px] opacity-20 hidden md:block"></div>
         <div className="relative z-10 w-full mb-12">
            <div className="text-center px-4 max-w-7xl mx-auto">
               <span className="text-[#F4B942] font-bold uppercase tracking-widest text-sm mb-3 block">Documental</span>
               <h2 className="text-3xl md:text-5xl font-display text-white mb-6">Conoce Nuestra Obra en Acción</h2>
               <p className="text-lg text-white/80 font-light mb-6 max-w-2xl mx-auto">
                 Descubre de primera mano cómo nuestras iniciativas están transformando la vida de las comunidades en el Pacífico colombiano.
               </p>
            </div>
         </div>
            
         <div className="w-full relative z-10">
           <div className="relative w-full h-0 pb-[56.25%] overflow-hidden bg-black">
             <iframe 
               className="absolute top-0 left-0 w-full h-full pointer-events-none sm:pointer-events-auto scale-105"
               src="https://www.youtube.com/embed/UIn_le2wXdk?autoplay=1&mute=1&loop=1&playlist=UIn_le2wXdk&controls=0&showinfo=0&rel=0" 
               title="Fundación Selva Pacífico" 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
               referrerPolicy="strict-origin-when-cross-origin"
               allowFullScreen
             ></iframe>
           </div>
         </div>
      </section>

      {/* FINAL CTA - DONATIONS */}
      <section className="relative py-32 bg-black text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583344605151-518ded7134d9?auto=format&fit=crop&q=80&w=2000" 
            alt="Impacto comunitario" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082A14] to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-white">
          <h2 className="text-4xl md:text-6xl font-display font-medium mb-6 text-[#ebebeb]">Únete al movimiento.</h2>
          <p className="text-xl md:text-2xl text-gray-300 font-light mb-12">
            Tu contribución genera un legado sostenible. Ayúdanos a sembrar el cambio hoy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Link to="/alianzas" className="bg-[#F4B942] text-[#082A14] hover:bg-white px-10 py-5 font-bold text-lg transition-colors flex justify-center items-center gap-2">
               Donate Now <Heart className="w-5 h-5" />
             </Link>
             <Link to="/contacto" className="bg-[#0077B6] hover:bg-[#005f92] text-white px-10 py-5 font-semibold text-lg transition-colors flex justify-center items-center">
               Partner With Us
             </Link>
          </div>
        </div>
      </section>

    </div>
  );
}