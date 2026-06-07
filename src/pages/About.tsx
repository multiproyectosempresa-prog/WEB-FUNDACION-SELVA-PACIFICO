import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import selvaPacifico2Img from '../assets/images/selva pacifico (2).webp';

export default function About() {
  return (
    <div className="w-full pt-20">
      
      {/* HEADER */}
      <section className="bg-brand-blue py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://www.fordfoundation.org/wp-content/uploads/2025/08/Afro-descendant_Story-Hero.jpg?w=1024" 
            alt="Fondo" 
            className="w-full h-full object-cover blur-sm"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Quiénes Somos
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-brand-gold-light max-w-3xl mx-auto font-light"
          >
            Somos agentes de cambio social comprometidos con la dignidad, la equidad y el futuro del Pacífico colombiano.
          </motion.p>
        </div>
      </section>

      {/* MISION & VISION */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div className="bg-gray-50 p-10 md:p-14 rounded-3xl border border-gray-100 shadow-lg relative overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 rounded-bl-[100px] -z-0"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-6 flex items-center gap-4">
                  <span className="w-12 h-1 bg-brand-gold rounded-full"></span>
                  Nuestra Misión
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  La Fundación Selva Pacífico se dedica a defender y promover los derechos de las comunidades afrocolombianas, raizales y palenqueras, actuando como agente del cambio social. Nos comprometemos a contribuir a la equidad social, a la justicia ambiental y al respeto de la diversidad cultural en Colombia, a través de la gestión de proyectos innovadores que fortalecen la identidad étnica y empoderan a estas comunidades en el buen uso de los recursos naturales.
                </p>
              </div>
            </div>

            <div className="bg-brand-blue text-white p-10 md:p-14 rounded-3xl shadow-lg relative overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 -z-0"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-display font-bold text-white mb-6 flex items-center gap-4">
                  <span className="w-12 h-1 bg-brand-gold rounded-full"></span>
                  Nuestra Visión
                </h2>
                <p className="text-white/90 text-lg leading-relaxed font-light">
                  Ser reconocidos a nivel nacional e internacional como líderes en la defensa y promoción de los derechos de las comunidades afrocolombianas, raizales y palenqueras, convirtiéndonos en un referente en la transformación social y el desarrollo sostenible.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* RESEÑA E HISTORIA */}
      <section className="py-24 bg-brand-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="lg:w-1/2 order-2 lg:order-1 space-y-6">
                <span className="text-brand-gold-light font-semibold uppercase tracking-wider text-sm">Nuestro Origen</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight">
                  Construyendo desde el territorio
                </h2>
                <div className="space-y-4 text-white/90 text-lg font-light leading-relaxed">
                  <p>
                    Nacimos del reconocimiento profundo de las realidades que viven las comunidades de nuestro Pacífico. Entendimos que la verdadera transformación no se dicta desde afuera, sino que se construye caminando junto a la gente, escuchando sus voces y respetando sus saberes.
                  </p>
                  <p>
                    A lo largo de los años, hemos enfocado nuestros esfuerzos en estructurar programas que aborden el desarrollo de manera integral: desde la nutrición infantil y el refuerzo educativo, hasta la preservación del patrimonio cultural y ambiental que caracteriza a nuestra región.
                  </p>
                  <p className="font-semibold text-white">
                    Trabajamos porque creemos firmemente que donde otros ven necesidades, nosotros vemos el inmenso potencial humano y comunitario listo para florecer en oportunidades.
                  </p>
                </div>
             </div>
             <div className="lg:w-1/2 order-1 lg:order-2">
                 <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                   <img 
                     src={selvaPacifico2Img} 
                     alt="Comunidad reunida" 
                     className="w-full h-full object-cover"
                   />
                 </div>
             </div>
           </div>
        </div>
      </section>

      {/* VALORES INSTITUCIONALES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
              Nuestros Valores
            </h2>
            <p className="text-gray-600 text-lg">
              Los principios inquebrantables que guían cada paso, cada proyecto y cada acción que realizamos junto a las comunidades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Valor 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-14 h-14 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-display font-bold text-brand-blue mb-3">Gratitud</h3>
               <p className="text-gray-600">Agradecemos profundamente cada alianza, cada esfuerzo y la confianza que las comunidades depositan en nuestra labor diaria.</p>
            </div>

            {/* Valor 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-14 h-14 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-display font-bold text-brand-blue mb-3">Transparencia</h3>
               <p className="text-gray-600">Actuamos con total claridad, rindiendo cuentas de nuestro impacto y recursos a donantes, aliados y beneficiarios.</p>
            </div>

            {/* Valor 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-display font-bold text-brand-blue mb-3">Espiritualidad</h3>
               <p className="text-gray-600">Reconocemos la fuerza espiritual como un pilar fundamental en la resiliencia y el avance de las comunidades.</p>
            </div>

            {/* Valor 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-14 h-14 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-display font-bold text-brand-blue mb-3">Trabajo en equipo</h3>
               <p className="text-gray-600">Creemos en el poder del colectivo. Los mayores logros sociales nacen de la colaboración entre todos los actores.</p>
            </div>

            {/* Valor 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-14 h-14 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-display font-bold text-brand-blue mb-3">Biodiversidad</h3>
               <p className="text-gray-600">Protegemos el inmenso tesoro natural del Pacífico, promoviendo un desarrollo en armonía con nuestro ecosistema.</p>
            </div>

            {/* Valor 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-display font-bold text-brand-blue mb-3">Responsabilidad</h3>
               <p className="text-gray-600">Asumimos el firme compromiso de ejecutar nuestros proyectos con excelencia técnica y profundo respeto humano.</p>
            </div>

          </div>
        </div>
      </section>

      {/* EQUIPO PROFESIONAL */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
              Equipo Profesional
            </h2>
            <p className="text-gray-600 text-lg">
              El equipo multidisciplinario de la Fundación Selva Pacífico trabaja articuladamente en procesos de transformación social, fortalecimiento comunitario, desarrollo sostenible, innovación, identidad cultural y construcción de oportunidades para las comunidades del Pacífico colombiano.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                id: 1,
                name: "Jesús Herney Murillo",
                profession: "Tecnólogo en Obras Civiles / Dibujante Arquitectónico",
                role: "Director Ejecutivo y Líder de Transformación Social",
                color: "brand-green",
                image: "https://ui-avatars.com/api/?name=Herney+Murillo&background=082A14&color=fff&size=200"
              },
              {
                id: 2,
                name: "José Ramón Castillo",
                profession: "Licenciado en Administración Educativa / Magíster en Desarrollo y Comunidad",
                role: "Director de Asuntos Étnicos y Desarrollo Comunitario",
                color: "brand-gold",
                image: "https://ui-avatars.com/api/?name=Jose+Ramon&background=F5A623&color=fff&size=200"
              },
              {
                id: 3,
                name: "César Augusto Hurtado Alomía",
                profession: "Ingeniero Industrial / Magíster en Gerencia de Proyectos",
                role: "Director de Proyectos y Gestión Territorial",
                color: "brand-blue",
                image: "https://ui-avatars.com/api/?name=Cesar+Augusto&background=02416b&color=fff&size=200"
              },
              {
                id: 4,
                name: "Javier Ramírez Pérez",
                profession: "Técnico Profesional en Diseño Gráfico y Publicidad / Técnico en Sistemas y Redes",
                role: "Director de Comunicaciones e Innovación Tecnológica",
                color: "brand-green",
                image: "https://ui-avatars.com/api/?name=Javier+Ramirez&background=082A14&color=fff&size=200"
              },
              {
                id: 5,
                name: "Rober Angulo Olave",
                profession: "Administrador de Empresas",
                role: "Coordinador de Programas y Desarrollo Comunitario",
                color: "brand-gold",
                image: "https://ui-avatars.com/api/?name=Rober+Angulo&background=F5A623&color=fff&size=200"
              },
              {
                id: 6,
                name: "Mayerly Murillo Torres",
                profession: "Diseñadora de Modas",
                role: "Directora de Diseño Social, Imagen Institucional y Moda Comunitaria",
                color: "brand-blue",
                image: "https://ui-avatars.com/api/?name=Mayerly+Murillo&background=02416b&color=fff&size=200"
              },
              {
                id: 7,
                name: "Yorleni Murillo Torres",
                profession: "Arquitecta / Diseñadora CAD / Modeladora Gráfica 3D",
                role: "Directora de Diseño Arquitectónico y Planeación Territorial",
                color: "brand-green",
                image: "https://ui-avatars.com/api/?name=Yorleni+Murillo&background=082A14&color=fff&size=200"
              },
              {
                id: 8,
                name: "Rafael Torres Hurtado",
                profession: "Contador Público",
                role: "Director Financiero y Contable",
                color: "brand-gold",
                image: "https://ui-avatars.com/api/?name=Rafael+Torres&background=F5A623&color=fff&size=200"
              },
              {
                id: 9,
                name: "Keni David Murillo Caicedo",
                profession: "Trabajador Social",
                role: "Coordinador de Bienestar Social y Desarrollo Comunitario",
                color: "brand-blue",
                image: "https://ui-avatars.com/api/?name=Keni+David&background=02416b&color=fff&size=200"
              }
            ].map((member) => (
              <div key={member.id} className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row">
                <div className={`sm:w-2/5 p-6 bg-${member.color}/10 flex items-center justify-center`}>
                   <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-white">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                   </div>
                </div>
                <div className="p-8 sm:w-3/5">
                  <h3 className="text-xl md:text-2xl font-display font-bold text-brand-blue mb-1">{member.name}</h3>
                  <p className={`text-${member.color} font-bold text-sm tracking-wide mb-2 uppercase`}>{member.role}</p>
                  <div className="w-12 h-1 bg-gray-200 mt-2 mb-4 rounded-full"></div>
                  <p className="text-gray-500 text-sm font-medium">Profesión:</p>
                  <p className="text-gray-700 text-sm leading-relaxed">{member.profession}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
             <h3 className="text-2xl font-display font-bold text-brand-blue mb-6 text-center">Áreas Estratégicas del Equipo</h3>
             <div className="flex flex-wrap justify-center gap-3">
                {["Dirección Ejecutiva", "Desarrollo Comunitario", "Gestión Territorial", "Asuntos Étnicos", "Comunicaciones y Branding", "Innovación Tecnológica e IA", "Arquitectura y Planeación", "Finanzas y Contabilidad", "Diseño Social y Moda Comunitaria", "Bienestar e Inclusión Social"].map((area, index) => (
                   <span key={index} className="bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-gray-700 shadow-sm">{area}</span>
                ))}
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
