import { motion } from 'motion/react';
import { Heart, Globe, Building2, MoveRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Donate() {
  return (
    <div className="w-full pt-20">
      
      {/* HEADER */}
      <section className="bg-brand-blue py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://cdn-ildnkdd.nitrocdn.com/AMFElagBeMjaalfLMXTfsVaauMFtXDMd/assets/images/optimized/rev-66a7644/ace.edu/wp-content/uploads/2024/12/24BLG018-Online-Learning-and-Higher-Ed_Blog-1024x628.jpg" 
            alt="Donaciones" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Alianzas y Donaciones
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed mb-10"
          >
            Tu apoyo nos permite continuar ejecutando programas sostenibles. Súmate como aliado estratégico o aportante y transformemos juntos el Pacífico.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
             <button className="bg-brand-gold hover:bg-brand-gold-light text-brand-blue px-10 py-5 rounded-full font-bold text-lg transition-transform transform hover:scale-105 shadow-xl inline-flex items-center gap-2">
               <Heart className="w-6 h-6" />
               Hacer una donación
             </button>
          </motion.div>
        </div>
      </section>

      {/* FORMAS DE APOYAR */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col text-center">
                 <div className="w-20 h-20 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
                   <Heart className="w-10 h-10" />
                 </div>
                 <h3 className="text-2xl font-display font-bold text-brand-blue mb-4">Donaciones Económicas</h3>
                 <p className="text-gray-600 mb-8 flex-grow">
                   Aportes únicos o mensuales para sostener los comedores comunitarios, centros de educación y logística territorial.
                 </p>
                 <button className="w-full border-2 border-brand-green text-brand-green font-semibold py-3 rounded-full hover:bg-brand-green hover:text-white transition-colors">
                   Donar ahora
                 </button>
              </div>

              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col text-center">
                 <div className="w-20 h-20 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mx-auto mb-6">
                   <Globe className="w-10 h-10" />
                 </div>
                 <h3 className="text-2xl font-display font-bold text-brand-blue mb-4">Cooperación Internacional</h3>
                 <p className="text-gray-600 mb-8 flex-grow">
                   Invitamos a ONGs y agencias internacionales a ejecutar proyectos conjuntos en territorio mediante nuestra plataforma operativa local.
                 </p>
                 <button className="w-full border-2 border-brand-gold text-brand-gold font-bold py-3 rounded-full hover:bg-brand-gold hover:text-brand-blue transition-colors">
                   Descargar Portafolio
                 </button>
              </div>

              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col text-center">
                 <div className="w-20 h-20 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-6">
                   <Building2 className="w-10 h-10" />
                 </div>
                 <h3 className="text-2xl font-display font-bold text-brand-blue mb-4">Responsabilidad Social</h3>
                 <p className="text-gray-600 mb-8 flex-grow">
                   Empresas privadas pueden canalizar su RSC hacia proyectos viables, medibles y auditables con beneficios tributarios.
                 </p>
                 <Link to="/contacto" className="w-full border-2 border-brand-blue text-brand-blue font-semibold py-3 rounded-full hover:bg-brand-blue hover:text-white transition-colors inline-block">
                   Contactar como Empresa
                 </Link>
              </div>

           </div>
        </div>
      </section>

      {/* TRANSPARENCIA INFO Y FORM */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-16 items-center">
             
             <div className="lg:w-1/2 space-y-6">
               <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
                 Transparencia y Legalidad
               </h2>
               <p className="text-lg text-gray-600">
                 Como Entidad Sin Ánimo de Lucro formalmente constituida, garantizamos el manejo riguroso de cada recurso recibido. Contamos con certificaciones y documentos legales abiertos al público y a nuestros donantes.
               </p>
               <ul className="space-y-4 pt-4">
                 <li className="flex items-center gap-3 text-gray-700 font-medium">
                   <MoveRight className="text-brand-green" /> Reportes anuales de gestión y sostenibilidad.
                 </li>
                 <li className="flex items-center gap-3 text-gray-700 font-medium">
                   <MoveRight className="text-brand-green" /> Certificados de donación para beneficios tributarios.
                 </li>
                 <li className="flex items-center gap-3 text-gray-700 font-medium">
                   <MoveRight className="text-brand-green" /> Auditoría externa a todos nuestros proyectos prioritarios.
                 </li>
               </ul>
             </div>

             <div className="lg:w-1/2 w-full">
               <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
                 <h3 className="text-2xl font-display font-bold text-brand-blue mb-6">Únete como Aliado Institucional</h3>
                 <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Nombre / Entidad</label>
                     <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                     <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de apoyo</label>
                     <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green">
                       <option>Financiación de proyecto</option>
                       <option>Aporte logístico/especie</option>
                       <option>Voluntariado corporativo</option>
                     </select>
                   </div>
                   <button className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold py-4 rounded-lg transition-colors mt-4">
                     Enviar Propuesta
                   </button>
                 </form>
               </div>
             </div>

           </div>
        </div>
      </section>

    </div>
  );
}
