import { motion } from 'motion/react';
import { HandHeart, Users, BookOpen, Wrench, Sprout } from 'lucide-react';
import volunteersHeroImg from '../assets/images/volunteers_hero_bg_1780614717963.png';
import volunteersActionImg from '../assets/images/volunteers_action_shot_1780614732560.png';
import humanitarianAidImg from '../assets/images/humanitarian_aid_1780614907919.png';
import givingToysImg from '../assets/images/giving_toys_1780614921013.png';
import playingFootballImg from '../assets/images/playing_football_1780614931672.png';
import givingClothesImg from '../assets/images/giving_clothes_1780614947436.png';

export default function Volunteers() {
  return (
    <div className="w-full pt-20">
      {/* HEADER */}
      <section className="bg-brand-blue py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src={volunteersHeroImg}
            alt="Voluntariado" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="mx-auto w-16 h-16 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mb-6 border border-brand-gold/30"
          >
             <HandHeart className="w-8 h-8" />
          </motion.div>
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
          >
            Voluntariado
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Dona tu tiempo, tu experiencia y tu corazón. Sé parte de la fuerza que está transformando el tejido social en el Pacífico colombiano.
          </motion.p>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-4xl mx-auto mb-16">
             <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-8">
               Personas que Inspiran, Manos que Transforman
             </h2>
             <div className="text-lg text-gray-600 leading-relaxed font-light space-y-6">
                <p>
                  En la Fundación Selva Pacífico creemos que el verdadero cambio nace cuando las personas deciden poner su talento, su tiempo y su corazón al servicio de los demás.
                </p>
                <p>
                  Nuestra Red de Voluntarios está conformada por ciudadanos, profesionales, estudiantes, líderes comunitarios y organizaciones que comparten un mismo propósito: construir un Pacífico colombiano más justo, solidario, sostenible e incluyente.
                </p>
                <p>
                  Cada jornada, cada sonrisa y cada acción voluntaria se convierte en una oportunidad para sembrar esperanza y fortalecer el tejido social de nuestras comunidades.
                </p>
             </div>
           </div>
        </div>
      </section>

      {/* POR QUÉ SER VOLUNTARIO */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2">
                 <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                    <img src={volunteersActionImg} alt="Voluntarios" className="w-full h-full object-cover" />
                 </div>
              </div>
              <div className="lg:w-1/2 space-y-12">
                 <div className="mb-4">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-blue">¿Por qué unirte a Selva Pacífico?</h2>
                 </div>
                 
                 <div className="space-y-10">
                   {/* Razón 1 */}
                   <div className="flex gap-6">
                      <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center shrink-0 font-bold text-2xl shadow-sm">1</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Impacto Real y Directo</h3>
                        <p className="text-gray-600 leading-relaxed mb-4">Participarás en proyectos sociales donde tu aporte genera resultados visibles y transforma la vida de niños, jóvenes, adultos mayores y familias en condición de vulnerabilidad.</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 font-medium">
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0"></div>Programas de seguridad alimentaria.</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0"></div>Refuerzo escolar y educación.</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0"></div>Jornadas de bienestar y desarrollo.</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0"></div>Actividades culturales y ambientales.</li>
                        </ul>
                      </div>
                   </div>

                   {/* Razón 2 */}
                   <div className="flex gap-6">
                      <div className="w-14 h-14 bg-[#082A14]/10 text-[#082A14] rounded-2xl flex items-center justify-center shrink-0 font-bold text-2xl shadow-sm">2</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Crecimiento Personal y Profesional</h3>
                        <p className="text-gray-600 leading-relaxed mb-4">El voluntariado es una experiencia que fortalece el liderazgo, la empatía y el trabajo colaborativo. Desarrollarás competencias en:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-gray-600 font-medium">
                           <li className="flex items-center gap-2"><span className="text-brand-green">✓</span> Liderazgo social</li>
                           <li className="flex items-center gap-2"><span className="text-brand-green">✓</span> Trabajo interdisciplinario</li>
                           <li className="flex items-center gap-2"><span className="text-brand-green">✓</span> Gestión comunitaria</li>
                           <li className="flex items-center gap-2"><span className="text-brand-green">✓</span> Resolución de conflictos</li>
                           <li className="flex items-center gap-2"><span className="text-brand-green">✓</span> Comunicación intercultural</li>
                           <li className="flex items-center gap-2"><span className="text-brand-green">✓</span> Innovación para el desarrollo</li>
                        </ul>
                      </div>
                   </div>

                   {/* Razón 3 */}
                   <div className="flex gap-6">
                      <div className="w-14 h-14 bg-brand-gold/20 text-brand-gold rounded-2xl flex items-center justify-center shrink-0 font-bold text-2xl shadow-sm">3</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Una Gran Red de Solidaridad</h3>
                        <p className="text-gray-600 leading-relaxed">Serás parte de una comunidad de personas comprometidas con el cambio social. Conocerás profesionales, líderes territoriales, organizaciones aliadas y voluntarios que comparten el sueño de construir oportunidades para el Pacífico colombiano.</p>
                      </div>
                   </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* PERFILES DE VOLUNTARIADO */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-4xl mx-auto mb-16">
             <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
               Perfiles de Voluntariado
             </h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                 <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-green group-hover:text-white transition-all">
                    <BookOpen className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-4">Educación y Formación</h3>
                 <p className="text-gray-600 font-light leading-relaxed">Docentes, licenciados, psicólogos, pedagogos, talleristas y estudiantes universitarios que deseen fortalecer procesos educativos y acompañar el programa "Todos Somos Uno".</p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col justify-center">
                 <div className="w-16 h-16 bg-brand-gold/20 text-brand-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-white transition-all">
                    <HandHeart className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-4">Salud y Nutrición</h3>
                 <p className="text-gray-600 font-light leading-relaxed">Médicos, enfermeros, nutricionistas, psicólogos, trabajadores sociales y profesionales de la salud que quieran aportar en jornadas comunitarias y en el programa "Corazones Felices".</p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col justify-center">
                 <div className="w-16 h-16 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Wrench className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-4">Logística y Operación Social</h3>
                 <p className="text-gray-600 font-light leading-relaxed">Personas con habilidades organizativas para apoyar campañas solidarias, entregas humanitarias, eventos comunitarios y gestión de donaciones.</p>
               </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col justify-center">
                 <div className="w-16 h-16 bg-[#082A14]/10 text-[#082A14] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#082A14] group-hover:text-white transition-all">
                    <Users className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-4">Desarrollo Comunitario y Cultura</h3>
                 <p className="text-gray-600 font-light leading-relaxed">Gestores culturales, artistas, líderes sociales, abogados, ingenieros, comunicadores y profesionales de distintas áreas que deseen fortalecer procesos de participación e innovación social.</p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col justify-center">
                 <div className="w-16 h-16 bg-brand-green-light/10 text-brand-green-light rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-green-light group-hover:text-white transition-all">
                    <Sprout className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-4">Tecnología e Innovación</h3>
                 <p className="text-gray-600 font-light leading-relaxed">Diseñadores gráficos, desarrolladores de software, comunicadores digitales, especialistas en IA, marketing y producción audiovisual que quieran contribuir a la transformación digital de las comunidades.</p>
              </div>
           </div>
        </div>
      </section>

      {/* BENEFICIOS Y COMPROMISO */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Beneficios */}
              <div className="bg-white p-10 md:p-12 rounded-3xl shadow-lg border border-gray-50">
                 <h3 className="text-3xl font-display font-bold text-brand-blue mb-8">Beneficios de ser Voluntario</h3>
                 <ul className="space-y-4 text-gray-600 font-medium">
                    <li className="flex gap-3"><div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>Certificado de participación.</li>
                    <li className="flex gap-3"><div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>Vinculación a proyectos sociales de alto impacto.</li>
                    <li className="flex gap-3"><div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>Formación en liderazgo y desarrollo comunitario.</li>
                    <li className="flex gap-3"><div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>Experiencia en trabajo territorial.</li>
                    <li className="flex gap-3"><div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>Integración a una red nacional e internacional de cooperación.</li>
                    <li className="flex gap-3"><div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>Oportunidad de construir un legado de transformación social.</li>
                 </ul>
              </div>

              {/* Nuestro Compromiso */}
              <div className="bg-[#082A14] text-white p-10 md:p-12 rounded-3xl shadow-xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full pointer-events-none"></div>
                 <h3 className="text-3xl font-display font-bold text-brand-gold mb-8 relative z-10">Nuestro Compromiso</h3>
                 <p className="text-white/90 font-light leading-relaxed mb-6 relative z-10">
                   La Fundación Selva Pacífico promueve un voluntariado basado en los principios de:
                 </p>
                 <div className="flex flex-wrap gap-3 mb-8 relative z-10">
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white backdrop-blur-sm border border-white/10">Servicio</span>
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white backdrop-blur-sm border border-white/10">Solidaridad</span>
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white backdrop-blur-sm border border-white/10">Respeto</span>
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white backdrop-blur-sm border border-white/10">Transparencia</span>
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white backdrop-blur-sm border border-white/10">Inclusión</span>
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white backdrop-blur-sm border border-white/10">Sostenibilidad</span>
                 </div>
                 <p className="text-white font-medium italic relative z-10">
                   "Cada voluntario representa una fuerza de cambio que multiplica oportunidades y fortalece la esperanza de cientos de familias."
                 </p>
              </div>

           </div>
        </div>
      </section>

      {/* GALERÍA DE VOLUNTARIADO */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-3xl mx-auto mb-16">
             <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-4">
               Nuestro Impacto en Acción
             </h2>
             <p className="text-lg text-gray-600 font-light">
               Conectando territorios y transformando vidas a través de la solidaridad, el juego y la ayuda humanitaria.
             </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="relative group rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-80 shadow-md">
                 <img src={humanitarianAidImg} alt="Ayuda Humanitaria" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-8">
                    <h3 className="text-white font-bold text-xl md:text-2xl">Ayuda Humanitaria y Alimentos</h3>
                 </div>
              </div>
              <div className="relative group rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-80 shadow-md">
                 <img src={givingToysImg} alt="Entrega de Juguetes" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-8">
                    <h3 className="text-white font-bold text-xl md:text-2xl">Llevando Alegría a los Niños</h3>
                 </div>
              </div>
              <div className="relative group rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-80 shadow-md">
                 <img src={playingFootballImg} alt="Jugando fútbol con niños" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-8">
                    <h3 className="text-white font-bold text-xl md:text-2xl">Deporte y Recreación</h3>
                 </div>
              </div>
              <div className="relative group rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-80 shadow-md">
                 <img src={givingClothesImg} alt="Entrega de Ropa" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-8">
                    <h3 className="text-white font-bold text-xl md:text-2xl">Entrega de Ropa y Donaciones</h3>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* FORMULARIO INSCRIPCION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-brand-blue p-8 md:p-12 rounded-3xl shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full pointer-events-none"></div>
             
             <div className="text-center mb-10 relative z-10">
                <h2 className="text-3xl font-display font-bold text-white mb-4">Inscríbete como Voluntario</h2>
                <p className="text-white/80">Déjanos tus datos y te contactaremos para las próximas jornadas y proyectos.</p>
             </div>

             <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-sm font-medium text-white/90 mb-2">Nombre completo *</label>
                     <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" placeholder="Ej. Juan Pérez" required />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-white/90 mb-2">Ciudad de residencia *</label>
                     <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" placeholder="Ej. Cali" required />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-sm font-medium text-white/90 mb-2">Correo electrónico *</label>
                     <input type="email" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" placeholder="correo@ejemplo.com" required />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-white/90 mb-2">Teléfono (WhatsApp Móvil) *</label>
                     <input type="tel" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" placeholder="+57 300 000 0000" required />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-sm font-medium text-white/90 mb-2">Perfil / Profesión / Oficio *</label>
                     <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" placeholder="Ej. Docente, Estudiante de enfermería, Abogado" required />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-white/90 mb-2">Disponibilidad de tiempo *</label>
                     <select className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold [&>option]:text-gray-900" required>
                        <option value="">Selecciona una opción</option>
                        <option value="fines_de_semana">Fines de semana</option>
                        <option value="entre_semana">Entre semana</option>
                        <option value="tiempo_completo">Tiempo completo / Prácticas</option>
                        <option value="por_proyecto">Por proyecto / Eventual</option>
                     </select>
                   </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-white/90 mb-2">¿Por qué te gustaría hacer voluntariado con nosotros?</label>
                   <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold resize-none" placeholder="Cuéntanos brevemente tu motivación..."></textarea>
                </div>

                <div className="text-center pt-4">
                  <button type="submit" className="bg-brand-gold hover:bg-brand-gold-light text-brand-blue font-bold py-4 px-10 rounded-xl transition-colors w-full md:w-auto text-lg shadow-lg">
                     Enviar Inscripción
                  </button>
                </div>
             </form>

           </div>
        </div>
      </section>

      {/* MENSAJE FINAL */}
      <section className="py-24 bg-gray-50 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green/10 text-brand-green rounded-full mb-8">
              <HandHeart className="w-8 h-8" />
           </div>
           <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-medium text-brand-blue mb-10 leading-snug italic">
             "El cambio social no lo construye una sola persona. Lo construimos juntos, cuando decidimos servir con amor, actuar con compromiso y sembrar esperanza en cada comunidad."
           </h3>
           <div>
              <p className="font-bold text-gray-900 text-lg mb-2">Fundación Selva Pacífico</p>
              <p className="text-brand-green font-medium">Conectando territorios, transformando vidas.</p>
           </div>
        </div>
      </section>

    </div>
  );
}
