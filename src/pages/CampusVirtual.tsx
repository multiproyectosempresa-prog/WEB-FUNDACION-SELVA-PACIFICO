import { motion } from 'motion/react';
import { 
  BookOpen, Users, Award, GraduationCap, MonitorPlay, Leaf, ShieldCheck, 
  HeartHandshake, Globe, ChevronRight, Briefcase, Languages, Rocket, UserPlus, 
  Lightbulb, MessagesSquare, Compass, BarChart, Computer, Home, CheckCircle2, ArrowRight, Search, PlayCircle, Clock, Landmark, Megaphone, Monitor
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import campusBannerImg from '../assets/images/ChatGPT Image 30 may 2026, 07_08_04 p.m.png';


const MOCK_COURSES = [
  { id: 1, category: "Liderazgo Comunitario", title: "Estructuración de Organizaciones Base", desc: "Aprende los fundamentos para crear y gestionar organizaciones sociales de manera efectiva.", img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "40 horas", cert: "Certificado", free: true },
  { id: 2, category: "Liderazgo Comunitario", title: "Liderazgo Social y Participación Ciudadana", desc: "Desarrolla habilidades para liderar procesos de transformación comunitaria.", img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800", modality: "Híbrida", duration: "30 horas", cert: "Certificado", free: true },
  { id: 3, category: "Medio Ambiente", title: "Educación Ambiental", desc: "Herramientas pedagógicas para la conservación del territorio y biodiversidad.", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "60 horas", cert: "Certificado", free: true },
  { id: 4, category: "Cultura y Patrimonio", title: "Formulación de Proyectos Culturales", desc: "Metodologías para estructurar y financiar iniciativas de conservación cultural.", img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "50 horas", cert: "Certificado", free: true },
  { id: 5, category: "Formación para el Trabajo", title: "Marketing Digital y Ventas", desc: "Estrategias para posicionar proyectos, marcas y servicios en el mundo digital.", img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "80 horas", cert: "Certificado", free: true },
  { id: 6, category: "Tecnología e Innovación", title: "Herramientas Digitales y Ofimática", desc: "Domina aplicaciones informáticas esenciales para el trabajo y el estudio.", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "40 horas", cert: "Certificado", free: true },
  { id: 7, category: "Proyecto de Vida", title: "Desarrollo Personal y Habilidades Blandas", desc: "Autoconocimiento, empoderamiento y herramientas para tu crecimiento personal.", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "30 horas", cert: "Certificado", free: true },
  { id: 8, category: "Proyecto de Vida", title: "Orientación Vocacional y Emprendimiento", desc: "Encuentra tu pasión y aprende las bases para emprender tu propio negocio.", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800", modality: "Virtual", duration: "45 horas", cert: "Certificado", free: true },
  { id: 9, category: "Medio Ambiente", title: "Conservación del Territorio y Economía Circular", desc: "Principios de sostenibilidad aplicados al entorno del Pacífico colombiano.", img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800", modality: "Presencial", duration: "120 horas", cert: "Certificado", free: false }
];

const MOCK_WORKSHOPS = [
  { id: 1, title: "Taller Práctico de Reciclaje Creativo", desc: "Creación de productos útiles a partir de residuos sólidos y materiales reciclados.", img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800", date: "Próximamente" },
  { id: 2, title: "Oratoria y Comunicación Asertiva", desc: "Desarrolla confianza para hablar en público y expresar tus ideas con claridad.", img: "https://images.unsplash.com/photo-1475721025505-117a5be5afcb?auto=format&fit=crop&q=80&w=800", date: "Abierto" },
  { id: 3, title: "Finanzas Personales Básicas", desc: "Aprende a gestionar tus ingresos, ahorrar y realizar presupuestos familiares.", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800", date: "Abierto" },
];

export default function CampusVirtual() {
  const [activeFilter, setActiveFilter] = useState("Todos los cursos");
  const [searchQuery, setSearchQuery] = useState("");

  const filters = [
    "Todos los cursos", "Gratuitos", "Diplomados", "Idiomas", 
    "Formación para el Trabajo", "Emprendimiento", "Medio Ambiente", 
    "Cultura", "Tecnología", "Liderazgo"
  ];

  const filteredCourses = MOCK_COURSES.filter(c => {
    // FIlter by search query
    if (searchQuery && !c.title.toLowerCase().includes(searchQuery.toLowerCase()) && !c.category.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
    }
    
    // Filter by active category
    if (activeFilter === "Todos los cursos") return true;
    if (activeFilter === "Gratuitos") return c.free;
    
    // Match based on string includes
    return c.category.includes(activeFilter) || activeFilter.includes(c.category.split(' ')[0]) || (activeFilter === "Emprendimiento" && c.category === "Proyecto de Vida") || (activeFilter === "Liderazgo" && c.category === "Liderazgo Comunitario");
  });

  return (
    <div className="w-full pt-16 md:pt-20 bg-[#F3F4F6]">
      {/* BANNER PRINCIPAL PLATAFORMA FORMATO ANCHO */}
      <section className="bg-white">
        <div className="w-full max-w-[1920px] mx-auto overflow-hidden">
          <img 
            src={campusBannerImg} 
            alt="Plataforma de Desarrollo Humano y Formación - Fundación Selva Pacífico" 
            className="w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* PORTAL DE ACCESO ESTUDIANTIL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16 relative z-10 mb-8">
        <div className="bg-[#082A14] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center border border-white/10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center"></div>
          
          <div className="md:w-1/2 relative z-10 text-white pr-0 md:pr-12 mb-10 md:mb-0">
             <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-brand-gold px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                 <UserPlus className="w-4 h-4" /> Campus Virtual
             </div>
             <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Portal de Estudiantes</h2>
             <p className="text-lg text-white/80 font-light mb-8 max-w-lg">
               Accede a tus cursos, revisa tu progreso, descarga certificados y conéctate con la comunidad de aprendizaje de la Fundación Selva Pacífico.
             </p>
          </div>

          <div className="md:w-1/2 w-full relative z-10">
             <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl">
               <h3 className="text-xl font-bold text-gray-900 mb-6">Iniciar Sesión</h3>
               <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                   <input type="email" placeholder="estudiante@correo.com" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                   <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                 </div>
                 <div className="flex items-center justify-between mt-2 mb-6 text-sm">
                   <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                     <input type="checkbox" className="rounded text-brand-green focus:ring-brand-green" /> Recordarme
                   </label>
                   <a href="#" className="font-medium text-brand-green hover:underline">¿Olvidaste tu contraseña?</a>
                 </div>
                 <button className="w-full bg-[#082A14] hover:bg-brand-green text-white font-bold py-3.5 rounded-xl transition-colors shadow-md">
                   Ingresar al Campus
                 </button>
               </form>
               <div className="mt-6 text-center text-sm text-gray-600">
                 ¿No tienes cuenta? <a href="#" className="font-medium text-brand-green hover:underline">Solicita tu acceso</a>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* BUSCADOR Y FILTROS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 md:-mt-8 relative z-10 mb-16">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-14 pr-4 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-green focus:bg-white transition-all md:text-lg" 
              placeholder="🔍 ¿Qué deseas aprender hoy?" 
            />
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-3">
            {filters.map(filter => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium transition-colors border ${activeFilter === filter ? 'bg-brand-green text-white border-brand-green' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-gray-300'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CATÁLOGO PRINCIPAL DE CURSOS - ESTILO MARKETPLACE */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex justify-between items-end mb-10">
           <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#082A14] mb-3">Catálogo de Cursos</h2>
              <p className="text-gray-600 text-lg">Explora nuestros programas y elige tu ruta de aprendizaje.</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col group h-full"
            >
              <div className="h-52 overflow-hidden relative">
                <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent group-hover:from-black/70 transition-all"></div>
                
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-brand-green text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                  {course.category}
                </div>
                
                {course.free && (
                  <div className="absolute top-4 right-4 bg-brand-gold text-[#082A14] text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    Gratis
                  </div>
                )}
                
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white drop-shadow-md">
                   <div className="flex items-center gap-3 text-xs font-semibold">
                      <span className="flex items-center gap-1"><MonitorPlay className="w-3.5 h-3.5" />{course.modality}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                   </div>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                   <PlayCircle className="w-16 h-16 text-white drop-shadow-2xl" />
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-brand-green transition-colors">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">{course.desc}</p>
                
                <div className="flex items-center gap-2 mb-6">
                   <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                      <Award className="w-4 h-4" />
                   </div>
                   <span className="text-sm font-medium text-gray-700">{course.cert} de Participación</span>
                </div>
                
                <div className="flex gap-3 mt-auto">
                  <button className="flex-1 bg-white border border-gray-200 text-gray-700 hover:border-brand-green hover:text-brand-green py-2.5 rounded-xl font-medium transition-colors text-sm">
                    Ver Curso
                  </button>
                  <button className="flex-1 bg-brand-green hover:bg-[#20632d] text-white py-2.5 rounded-xl font-medium transition-colors text-sm shadow-sm flex items-center justify-center gap-1">
                    <UserPlus className="w-4 h-4" /> Inscribirme
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredCourses.length === 0 && (
             <div className="col-span-full py-16 text-center text-gray-500">
                No se encontraron cursos para esta categoría.
             </div>
          )}
        </div>
      </section>

      {/* FORMACIÓN INTERNACIONAL Y DIPLOMADOS */}
      <section className="py-24 bg-gradient-to-br from-[#082A14] to-[#124b26] relative overflow-hidden text-white">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
             <div className="inline-flex items-center gap-2 bg-brand-gold text-[#082A14] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <GraduationCap className="w-4 h-4" /> En articulación con TALEH y entidades aliadas
             </div>
             <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">Diplomados, Especializaciones y Programas de Formación Internacional</h2>
             <p className="text-xl text-white/80 leading-relaxed">
               La Fundación Selva Pacífico impulsa oportunidades de formación académica y desarrollo profesional mediante programas de capacitación y estudios avanzados, abriendo puertas a nuevas oportunidades.
             </p>
          </div>

          {/* DIPLOMADOS */}
          <div className="mb-20">
             <h3 className="text-3xl font-display font-bold text-brand-gold mb-8 flex items-center gap-3">
               <Briefcase className="w-8 h-8" /> Diplomados para el Trabajo y el Desarrollo Profesional
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                   <p className="text-lg text-white/80 mb-6">Programas orientados al fortalecimiento de competencias laborales, personales y empresariales.</p>
                   <ul className="space-y-4">
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" /> <span className="text-white/90">Matrícula gestionada a través de la Fundación Selva Pacífico.</span></li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" /> <span className="text-white/90">Becas y descuentos especiales para participantes.</span></li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" /> <span className="text-white/90">Formación virtual con acceso a plataforma educativa (Aprox. 2 meses).</span></li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" /> <span className="text-white/90">Certificación de participación en programas de diplomado.</span></li>
                   </ul>
                </div>
                <div className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl">
                   <h4 className="text-xl font-bold text-white mb-4">Inversión Subsidiada</h4>
                   <p className="text-white/80 mb-6">Desde <span className="text-3xl font-black text-brand-gold block mt-2">$100.000 COP hasta $200.000 COP</span></p>
                   <p className="text-sm text-white/60 italic mb-8">*(Sujeto a convocatorias, becas y programas vigentes).*</p>
                   <button className="w-full bg-brand-gold text-[#082A14] hover:bg-white px-6 py-3 rounded-xl font-bold transition-colors">
                     Ver Convocatorias Disponibles
                   </button>
                </div>
             </div>
          </div>
          
          {/* POSGRADOS & ESPECIALIZACIONES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
             <div className="bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-md p-8 rounded-2xl transition-all">
                <BookOpen className="w-10 h-10 text-brand-gold mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Educación Continua y Posgrados</h3>
                <p className="text-white/80 mb-6">Programas académicos ofertados a través de instituciones aliadas y escuelas internacionales en áreas de Administración, Ingeniería, Sostenibilidad e Innovación.</p>
                <a href="#" className="text-brand-gold font-semibold flex items-center gap-2">Conocer áreas de interés <ArrowRight className="w-4 h-4" /></a>
             </div>
             
             <div className="bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-md p-8 rounded-2xl transition-all">
                <Award className="w-10 h-10 text-brand-gold mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Especializaciones y Maestrías</h3>
                <p className="text-white/80 mb-6">Acceso a programas de formación avanzada con beneficios como becas parciales, descuentos especiales y formación virtual internacional.</p>
                <a href="#" className="text-brand-gold font-semibold flex items-center gap-2">Explorar programas <ArrowRight className="w-4 h-4" /></a>
             </div>
          </div>
        </div>
      </section>

      {/* CENTRO DE IDIOMAS */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-3xl">
                 <div className="inline-flex items-center gap-2 text-brand-blue font-bold tracking-wider uppercase text-sm mb-4">
                    <Languages className="w-5 h-5" /> Centro de Idiomas
                 </div>
                 <h2 className="text-4xl md:text-5xl font-display font-bold text-[#082A14] mb-6">Abre puertas al mundo</h2>
                 <p className="text-lg text-gray-600">Todos los programas podrán incluir oportunidades de formación complementaria en idiomas en modalidades de inmersión, negocios y conversación.</p>
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {[
                { name: "Inglés", img: "https://images.unsplash.com/photo-1526436104040-7abf0cefa6f2?auto=format&fit=crop&q=80&w=600" },
                { name: "Francés", img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=600" },
                { name: "Alemán", img: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?auto=format&fit=crop&q=80&w=600" },
                { name: "Italiano", img: "https://images.unsplash.com/photo-1515542622106-78b28af7815d?auto=format&fit=crop&q=80&w=600" },
                { name: "Portugués", img: "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?auto=format&fit=crop&q=80&w=600" }
              ].map(lang => (
                 <div key={lang.name} className="group relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md cursor-pointer">
                    <img src={lang.img} alt={lang.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082A14] via-black/40 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                       <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{lang.name}</h3>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* BECAS Y BENEFICIOS */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-brand-gold rounded-[2rem] p-8 md:p-12 lg:p-16 flex flex-col md:flex-row shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-12 translate-x-20"></div>
              
              <div className="md:w-1/2 relative z-10 text-[#082A14] pr-0 md:pr-12 mb-10 md:mb-0">
                 <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">Compromiso Selva Pacífico</h2>
                 <p className="text-lg font-medium opacity-90 mb-8 max-w-lg">
                   Nuestro propósito es acercar oportunidades educativas a las comunidades, facilitando el acceso a formación de calidad, programas subsidiados y becas para fortalecer proyectos de vida.
                 </p>
                 <button className="bg-[#082A14] hover:bg-[#124b26] text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-lg flex items-center justify-center gap-2">
                   Vincularme a la Fundación <ArrowRight className="w-5 h-5" />
                 </button>
              </div>
              
              <div className="md:w-1/2 relative z-10 gap-3 md:gap-4 flex flex-col h-full justify-center">
                 {[
                   "Formación gratuita en capacidades clave.",
                   "Programas de diplomados subsidiados.",
                   "Becas parciales para posgrados.",
                   "Descuentos en instituciones aliadas.",
                 ].map((benefit, i) => (
                   <div key={i} className="flex items-center gap-4 bg-white/50 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/40 shadow-sm transition-transform hover:translate-x-2 cursor-default">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                         <GraduationCap className="w-5 h-5 text-[#082A14]" />
                      </div>
                      <span className="font-bold text-[#082A14]">{benefit}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* EMPLEABILIDAD Y PANEL INFORMATIVO */}
      <section id="empleabilidad" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ color: '#060505' }}>
           <div className="text-center mb-16 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
                 <Briefcase className="w-4 h-4" /> Crecimiento Profesional
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#082A14] mb-4">Formación para Crecer Profesionalmente</h2>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mb-20">
              {[
                { icon: <Briefcase />, title: "Bolsa de Empleo", d: "Vacantes exclusivas" },
                { icon: <Computer />, title: "Prácticas", d: "Conexión corporativa" },
                { icon: <GraduationCap />, title: "Pasantías", d: "Primer empleo" },
                { icon: <HeartHandshake />, title: "Voluntariado", d: "Impacto social" },
                { icon: <Rocket />, title: "Emprendimiento", d: "Apoyo a negocios" },
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-100 p-6 rounded-2xl text-center hover:bg-white hover:shadow-xl transition-all group cursor-pointer">
                   <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-green mx-auto mb-4 group-hover:scale-110 shadow-sm transition-transform">
                      {item.icon}
                   </div>
                   <h4 className="font-bold text-gray-900 mb-1 leading-tight">{item.title}</h4>
                   <p className="text-xs text-gray-500">{item.d}</p>
                </div>
              ))}
           </div>
           
           <div className="border border-gray-200 bg-gray-50 rounded-3xl p-8 md:p-12 mb-20">
              <div className="flex flex-col md:flex-row items-center gap-10">
                 <div className="md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1000" alt="Panel de estudiante" className="w-full rounded-2xl shadow-lg border border-gray-200" referrerPolicy="no-referrer" />
                 </div>
                 <div className="md:w-1/2">
                    <h3 className="text-3xl font-display font-bold text-[#082A14] mb-6">Tu Área Personalizada de Estudio</h3>
                    <p className="text-lg text-gray-600 mb-8">Nuestra plataforma está diseñada para acompañar tu proceso con herramientas enfocadas en lograr resultados.</p>
                    
                    <ul className="space-y-4">
                       <li className="flex items-center gap-4">
                          <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                          <span className="font-medium text-gray-800">Mis Cursos y Ruta de Aprendizaje.</span>
                       </li>
                       <li className="flex items-center gap-4">
                          <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                          <span className="font-medium text-gray-800">Panel de Certificados (Diplomas y constancias).</span>
                       </li>
                       <li className="flex items-center gap-4">
                          <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                          <span className="font-medium text-gray-800">Perfil Académico e Historial de Avances.</span>
                       </li>
                    </ul>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* ALIANZAS ACADÉMICAS */}
      <section className="py-20 bg-gray-50 border-t border-gray-100 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-gray-500 font-bold tracking-wider uppercase text-sm mb-4">
             <HeartHandshake className="w-5 h-5" /> Red de Colaboración
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-[#082A14] mb-12">Alianzas Académicas Estratégicas</h2>
          
          <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 max-w-4xl mx-auto mb-16">
             <div className="w-full md:w-1/2 bg-white border border-gray-200 p-8 rounded-3xl flex flex-col justify-center gap-4 hover:shadow-xl transition-all hover:-translate-y-2">
                <h3 className="text-5xl font-black text-[#082A14] tracking-tighter">CEUPE<span className="text-brand-gold text-lg block font-normal tracking-wide mt-2">European Business School</span></h3>
                <p className="text-sm text-gray-600 mt-2">Escuela internacional especializada en formación empresarial, maestrías, MBA, especializaciones y educación continua.</p>
             </div>
             <div className="w-full md:w-1/2 bg-white border border-gray-200 p-8 rounded-3xl flex flex-col justify-center gap-4 hover:shadow-xl transition-all hover:-translate-y-2">
                <h3 className="text-5xl font-black text-brand-blue tracking-tighter">Taleh<span className="text-gray-500 text-lg block font-normal tracking-wide mt-2">Ecosistema Universitario</span></h3>
                <p className="text-sm text-gray-600 mt-2">Ecosistema académico para conectar estudiantes con formación, becas y programas educativos internacionales.</p>
             </div>
          </div>
          
          <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl p-6 md:p-8 text-left shadow-sm">
             <div className="flex items-start gap-4">
                <ShieldCheck className="w-8 h-8 text-brand-gold shrink-0 mt-1" />
                <div>
                   <h4 className="font-bold text-gray-900 mb-2">Nota Institucional</h4>
                   <p className="text-gray-600 text-sm leading-relaxed italic">
                     "La disponibilidad de programas, becas, descuentos, certificaciones, reconocimientos académicos y procesos de validación dependerá de las condiciones establecidas por cada institución educativa, entidad certificadora y normativas vigentes en los países correspondientes."
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* MAESTRIAS RECOMENDADAS CEUPE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-4xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-[#082A14] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                 <Award className="w-4 h-4" /> Recomendaciones Especiales
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-[#082A14] mb-6">Maestrías de CEUPE</h2>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Con base en las líneas estratégicas de la Fundación Selva Pacífico (cooperación internacional, desarrollo comunitario, sostenibilidad ambiental, educación, formulación de proyectos y fortalecimiento institucional), estas son las maestrías más relevantes:
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               {
                 title: "Coordinación de ONGs para el Desarrollo",
                 desc: "Especializada en gestión de organizaciones sociales, cooperación internacional, desarrollo sostenible, liderazgo y formulación de proyectos de impacto social.",
                 category: "Cooperación",
                 img: "https://images.unsplash.com/photo-1469571433459-5dcd7cfa57c8?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Administración y Políticas Públicas",
                 desc: "Fortalece capacidades para trabajar con gobiernos, entidades públicas, políticas sociales y gestión territorial.",
                 category: "Gestión Pública",
                 img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Gestión Pública y Políticas Gubernamentales",
                 desc: "Ideal para fortalecer la relación de la Fundación con alcaldías, gobernaciones y organismos nacionales e internacionales.",
                 category: "Políticas",
                 img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Calidad, Medio Ambiente, PRL y RSC",
                 desc: "Permite implementar sistemas de gestión ambiental, sostenibilidad y responsabilidad social en proyectos comunitarios y empresariales.",
                 category: "Sostenibilidad",
                 img: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Gestión y Auditoría Sostenible",
                 desc: "Enfocado en sostenibilidad, medición de impacto y cumplimiento de estándares ambientales y sociales.",
                 category: "Medio Ambiente",
                 img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Energías Renovables y Proyectos Energéticos",
                 desc: "Muy útil para proyectos de desarrollo rural, comunidades apartadas y soluciones sostenibles para el Pacífico colombiano.",
                 category: "Energía",
                 img: "https://images.unsplash.com/photo-1509391366360-1f9509e088bf?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Arquitectura Sostenible",
                 desc: "Alineada con los proyectos de vivienda tecnológica y sostenible que impulsa la Fundación Selva Pacífico.",
                 category: "Infraestructura",
                 img: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Calidad y Seguridad Alimentaria",
                 desc: "Especialmente relevante para programas de alimentación infantil como Corazones Felices y proyectos agroindustriales.",
                 category: "Nutrición",
                 img: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Educación Inclusiva e Intercultural",
                 desc: "Fortalece programas educativos dirigidos a comunidades afrodescendientes, rurales y étnicas.",
                 category: "Educación",
                 img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Dirección y Gestión Educativa",
                 desc: "Permite liderar programas de formación, capacitación comunitaria y fortalecimiento institucional en el sector educativo.",
                 category: "Gestión",
                 img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800"
               }
             ].map((master, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col group h-full"
                >
                  <div className="h-52 overflow-hidden relative">
                    <img 
                      src={master.img} 
                      alt={master.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent group-hover:from-black/70 transition-all"></div>
                    
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-brand-green text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                      {master.category}
                    </div>
                    
                    <div className="absolute top-4 right-4 bg-brand-gold text-[#082A14] text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                      Becas
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white drop-shadow-md">
                       <div className="flex items-center gap-3 text-xs font-semibold">
                          <span className="flex items-center gap-1"><MonitorPlay className="w-3.5 h-3.5" />Online</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Flexible</span>
                       </div>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-brand-green transition-colors">{master.title}</h3>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">{master.desc}</p>
                    
                    <div className="flex items-center gap-2 mb-6">
                       <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                          <Award className="w-4 h-4" />
                       </div>
                       <span className="text-sm font-medium text-gray-700">Titulación Internacional CEUPE</span>
                    </div>
                    
                    <div className="flex gap-3 mt-auto">
                      <button className="flex-1 bg-white border border-gray-200 text-gray-700 hover:border-brand-green hover:text-brand-green py-2.5 rounded-xl font-medium transition-colors text-sm">
                        Detalles
                      </button>
                      <button className="flex-1 bg-[#082A14] text-white hover:bg-brand-green py-2.5 rounded-xl font-medium transition-colors shadow-md hover:shadow-lg text-sm">
                        Inscribirse
                      </button>
                    </div>
                  </div>
                </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* PROGRAMAS TALEH */}
      <section className="py-20 bg-gray-50 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-4xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 bg-brand-green/20 text-brand-green px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                 <Monitor className="w-4 h-4" /> Formación y Certificación
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">Programas de TALEH</h2>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Potenciamos capacidades institucionales y comunitarias a través de los programas especializados de Taleh, alineados con el desarrollo territorial y social.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               {
                 title: "MBA – Maestría en Administración de Negocios",
                 desc: "Fortalece competencias directivas, liderazgo organizacional, planificación estratégica y gestión institucional. Ideal para directivos y coordinadores de proyectos.",
                 category: "Negocios",
                 img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Maestría en Gestión Empresarial",
                 desc: "Permite desarrollar capacidades para crear, gestionar e innovar en organizaciones con impacto social y económico.",
                 category: "Empresa",
                 img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Maestría en Inteligencia y Liderazgo Emocional",
                 desc: "Enfocada en liderazgo, trabajo en equipo, resolución de conflictos y fortalecimiento de capacidades humanas.",
                 category: "Liderazgo",
                 img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Maestría en Dirección de Recursos Humanos",
                 desc: "Especializada en gestión del talento humano, fortalecimiento organizacional y desarrollo de equipos de alto desempeño.",
                 category: "RRHH",
                 img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Programas en Medio Ambiente y Energías Renovables",
                 desc: "Orientados a la sostenibilidad ambiental, conservación de ecosistemas y desarrollo de proyectos verdes.",
                 category: "Ambiental",
                 img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Programas en Derecho y Gestión Pública",
                 desc: "Permiten fortalecer capacidades para trabajar con entidades gubernamentales, contratación pública y políticas.",
                 category: "Derecho",
                 img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Programas en Educación",
                 desc: "Ideales para el fortalecimiento de iniciativas educativas y otros programas de formación comunitaria.",
                 category: "Educación",
                 img: "https://images.unsplash.com/photo-1427504494785-319ce83d506c?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Programas en Logística y Comercio Internacional",
                 desc: "Importantes para proyectos productivos, exportaciones, cadenas de valor y cooperación internacional.",
                 category: "Logística",
                 img: "https://images.unsplash.com/photo-1586528116311-ad8ed7c1590a?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Programas en Marketing y Comunicación",
                 desc: "Permiten fortalecer la comunicación institucional, el posicionamiento digital y estrategias de captación.",
                 category: "Marketing",
                 img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Programas en Sistemas y Tecnología",
                 desc: "Enfocados en transformación digital, innovación tecnológica y fortalecimiento de capacidades digitales.",
                 category: "Tecnología",
                 img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
               }
             ].map((master, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col group h-full"
                >
                  <div className="h-52 overflow-hidden relative">
                    <img 
                      src={master.img} 
                      alt={master.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent group-hover:from-black/70 transition-all"></div>
                    
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-brand-green text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                      {master.category}
                    </div>
                    
                    <div className="absolute top-4 right-4 bg-brand-gold text-[#082A14] text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                      Becas
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white drop-shadow-md">
                       <div className="flex items-center gap-3 text-xs font-semibold">
                          <span className="flex items-center gap-1"><MonitorPlay className="w-3.5 h-3.5" />Online</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Flexible</span>
                       </div>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-brand-green transition-colors">{master.title}</h3>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">{master.desc}</p>
                    
                    <div className="flex items-center gap-2 mb-6">
                       <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                          <Award className="w-4 h-4" />
                       </div>
                       <span className="text-sm font-medium text-gray-700">Certificación TALEH</span>
                    </div>
                    
                    <div className="flex gap-3 mt-auto">
                      <button className="flex-1 bg-white border border-gray-200 text-gray-700 hover:border-brand-green hover:text-brand-green py-2.5 rounded-xl font-medium transition-colors text-sm">
                        Detalles
                      </button>
                      <button className="flex-1 bg-[#082A14] text-white hover:bg-brand-green py-2.5 rounded-xl font-medium transition-colors shadow-md hover:shadow-lg text-sm">
                        Inscribirse
                      </button>
                    </div>
                  </div>
                </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* TALLERES PRÁCTICOS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-end mb-10">
              <div>
                 <h2 className="text-3xl md:text-4xl font-display font-bold text-[#082A14] mb-3">Talleres y Convocatorias Abiertas</h2>
                 <p className="text-gray-600 text-lg">Inscríbete en nuestros próximos talleres prácticos y jornadas de formación comunitaria.</p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {MOCK_WORKSHOPS.map((workshop, index) => (
                <motion.div 
                  key={workshop.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col group"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img src={workshop.img} alt={workshop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-brand-green text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                      Presencial
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-brand-gold text-sm font-bold mb-3">
                      <Clock className="w-4 h-4" /> {workshop.date}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-brand-green transition-colors">{workshop.title}</h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-grow">{workshop.desc}</p>
                    
                    <button className="w-full bg-white border border-gray-200 text-gray-700 hover:border-brand-green hover:text-brand-green py-2.5 rounded-xl font-medium transition-colors text-sm shadow-sm">
                      Preinscribirse
                    </button>
                  </div>
                </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* IMPACTO SOCIAL CONTADORES (ANIMADOS CON MOTION) */}
      <section className="py-24 bg-[#082A14] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center divide-x divide-white/10">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="px-4">
                 <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2 text-brand-gold">+1,2K</div>
                 <div className="font-bold uppercase tracking-widest text-[10px] sm:text-xs text-white/80">Personas<br/>Formadas</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="px-4">
                 <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2 text-brand-gold">45</div>
                 <div className="font-bold uppercase tracking-widest text-[10px] sm:text-xs text-white/80">Cursos<br/>Desarrollados</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="px-4">
                 <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2 text-brand-gold">12</div>
                 <div className="font-bold uppercase tracking-widest text-[10px] sm:text-xs text-white/80">Diplomados<br/>Activos</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="px-4">
                 <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2 text-brand-gold">80</div>
                 <div className="font-bold uppercase tracking-widest text-[10px] sm:text-xs text-white/80">Organizaciones<br/>Fortalecidas</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="px-4">
                 <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2 text-brand-gold">25</div>
                 <div className="font-bold uppercase tracking-widest text-[10px] sm:text-xs text-white/80">Comunidades<br/>Impactadas</div>
              </motion.div>
           </div>
        </div>
      </section>

    </div>
  );
}
