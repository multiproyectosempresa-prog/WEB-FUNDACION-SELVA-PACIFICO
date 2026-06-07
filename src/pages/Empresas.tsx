import { motion } from 'motion/react';
import { 
  Building2, Users, LineChart, Award, GraduationCap, Video, CheckCircle2, 
  PlayCircle, ArrowRight, BrainCircuit, Sparkles, Code, PieChart, Shield
} from 'lucide-react';

const AI_COURSES = [
  { title: "Inteligencia Artificial en la Gestión de Proyectos", cat: "Negocios", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" },
  { title: "Liderazgo Humano potenciado con IA", cat: "Desarrollo Personal", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" },
  { title: "Creación de Agentes en ChatGPT", cat: "Tecnología", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600" },
  { title: "Power BI Avanzado con IA", cat: "Tecnología", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600" },
  { title: "Gestión del talento humano con IA", cat: "Recursos Humanos", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=600" },
  { title: "Evaluación de Proyectos de Inversión con IA", cat: "Finanzas", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600" },
  { title: "Automatiza tu estrategia comercial con IA", cat: "Ventas", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=600" },
  { title: "Ciberseguridad y ChatGPT", cat: "Tecnología", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600" },
];

const CATEGORIES = [
  "Inteligencia Artificial", "Marketing", "Diseño y creatividad", "Sostenibilidad", 
  "Producción y video", "Tecnología y digital", "Desarrollo Personal", 
  "Recursos Humanos", "Negocios", "Microsoft Office", "Fotografía", "Master Talks"
];

export default function Empresas() {
  return (
    <div className="w-full pt-16 md:pt-20 bg-[#F8FAFC]">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#082A14] to-[#124b26] text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="inline-flex items-center gap-2 bg-brand-gold text-[#082A14] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Building2 className="w-4 h-4" /> Soluciones Corporativas
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Potencia el talento de tu organización
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-lg leading-relaxed">
              Desarrolla y mejora las habilidades de tu equipo con la Plataforma de Desarrollo Humano y Formación de la Fundación Selva Pacífico.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-gold hover:bg-[#e6c138] text-[#082A14] px-8 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2">
                Solicitar Demo Gratis - 15 días <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2">
                Conocer Planes
              </button>
            </div>
            <p className="mt-6 text-sm text-white/70 italic">
              Entérate aquí por qué somos líderes en capacitación y desarrollo en la región.
            </p>
          </div>
          
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="text-3xl lg:text-4xl font-black text-brand-gold mb-2">+80</div>
              <p className="text-xs lg:text-sm font-medium text-white/80 uppercase">Empresas se capacitan con nosotros</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="text-3xl lg:text-4xl font-black text-brand-gold mb-2">+1.2K</div>
              <p className="text-xs lg:text-sm font-medium text-white/80 uppercase">Colaboradores capacitados</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="text-3xl lg:text-4xl font-black text-brand-gold mb-2">4.7/5</div>
              <p className="text-xs lg:text-sm font-medium text-white/80 uppercase">Puntuación en nuestros cursos</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 flex flex-col justify-center">
              <p className="text-sm lg:text-base font-bold text-white leading-tight">Y seguimos creciendo para impactar más vidas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST METRICS */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">
            Más de 80 organizaciones e instituciones confían en nuestra plataforma
          </h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logos representativos genéricos / placeholders */}
            <div className="text-xl font-black text-gray-800 flex items-center gap-2"><Building2 className="w-6 h-6"/> Alcaldías Locales</div>
            <div className="text-xl font-black text-gray-800 flex items-center gap-2"><Building2 className="w-6 h-6"/> ONGs Aliadas</div>
            <div className="text-xl font-black text-gray-800 flex items-center gap-2"><Building2 className="w-6 h-6"/> Empresas del Pacífico</div>
            <div className="text-xl font-black text-gray-800 flex items-center gap-2"><Building2 className="w-6 h-6"/> Cooperación Int.</div>
          </div>
        </div>
      </section>

      {/* POR QUE APRENDER CON NOSOTROS */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center md:text-left mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[#082A14] mb-4">¿Por qué aprender con nuestra plataforma?</h2>
            <p className="text-lg text-gray-600 max-w-2xl">Diseñada para ofrecer la mejor experiencia educativa y corporativa del mercado.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Users />, title: "Docentes altamente calificados", desc: "Tu equipo aprenderá de profesionales reconocidos de Latinoamérica y la región del Pacífico." },
              { icon: <Video />, title: "Avance a su propio ritmo", desc: "Todo nuestro contenido es grabado y online para que avancen en el momento que prefieran." },
              { icon: <BrainCircuit />, title: "Cursos Actualizados", desc: "Alineados a las tendencias laborales, nuestros programas están en constante actualización." },
              { icon: <Sparkles />, title: "Máxima Calidad", desc: "Producción audiovisual de primer nivel para garantizar la mejor inmersión y retención." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green mb-6">
                  {feature.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-3 text-lg">{feature.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARACTERISTICAS DEL SERVICIO / PLANES B2B */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#082A14] mb-6">Tenemos las mejores soluciones corporativas</h2>
              <p className="text-lg text-gray-600 mb-8">Planes y recursos a tu medida para llevar la formación de tus colaboradores al siguiente nivel.</p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-gold/20 rounded-full flex items-center justify-center shrink-0">
                    <LineChart className="w-6 h-6 text-[#082A14]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Reportes y data de avance en tiempo real</h4>
                    <p className="text-gray-600 text-sm">Acceso a un Dashboard corporativo para medir el avance de tus colaboradores en cada curso y métricas clave.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-gold/20 rounded-full flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-[#082A14]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Exámenes y proyectos aplicados</h4>
                    <p className="text-gray-600 text-sm">Evaluaciones y proyectos finales que aseguran que el conocimiento se transforme en competencias reales.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-gold/20 rounded-full flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-[#082A14]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Certificados co-brandeados</h4>
                    <p className="text-gray-600 text-sm">Certificados acreditativos en alianza con la Fundación Selva Pacífico por cada programa superado.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" alt="Dashboard corporativo" className="rounded-2xl shadow-xl w-full" />
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#082A14] mb-6">Otros servicios exclusivos para tu empresa</h2>
              <div className="space-y-8 mt-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-green/20 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Acompañamiento B2B Personalizado</h4>
                    <p className="text-gray-600 text-sm">Durante todo el periodo contarás con asesoría constante de nuestro equipo comercial e institucional.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-green/20 rounded-full flex items-center justify-center shrink-0">
                    <PlayCircle className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Lives y eventos corporativos</h4>
                    <p className="text-gray-600 text-sm">Gestión, asesoramiento y producción de eventos, masterclass y lives corporativos 100% online.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-green/20 rounded-full flex items-center justify-center shrink-0">
                    <Code className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Creación de cursos propios a medida</h4>
                    <p className="text-gray-600 text-sm">Podrás crear cursos exclusivos. Te asesoramos en el diseño instruccional, producción y edición de la ruta.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
               <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800" alt="Equipo corporativo trabajando y grabando" className="rounded-2xl shadow-xl w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* CURSOS IA & TRENDING */}
      <section className="py-24 bg-[#082A14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Aprende con los cursos que el mercado necesita</h2>
            <p className="text-lg text-white/80 max-w-3xl mx-auto">
              Rutas de aprendizaje con Inteligencia Artificial, Marketing, Gestión, y habilidades que están definiendo el futuro.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AI_COURSES.map((course, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group cursor-pointer"
              >
                <div className="h-40 overflow-hidden relative">
                  <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-brand-green px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {course.cat}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-white text-base leading-tight mb-4 group-hover:text-brand-gold transition-colors">{course.title}</h4>
                  <div className="flex items-center text-xs text-white/60 font-medium">
                    <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-gold" /> Con IA
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="bg-brand-gold hover:bg-[#e6c138] text-[#082A14] px-8 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 mx-auto">
              Ver todas las rutas de aprendizaje <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS DISPONIBLES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[#082A14]">Explora nuestras Categorías</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {CATEGORIES.map((cat, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-200 hover:border-brand-green hover:shadow-md px-6 py-4 rounded-xl text-gray-800 font-semibold transition-all cursor-pointer">
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA FINAL */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#082A14] mb-8">
            Contamos con diferentes planes dependiendo de la cantidad de colaboradores.
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Tienes la opción de personalizarlo en base a las necesidades y retos de tu organización.
          </p>
          <button className="bg-brand-green hover:bg-[#20632d] text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-brand-green/30 inline-flex items-center gap-2">
            Contactar a un asesor <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

    </div>
  );
}
