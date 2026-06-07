import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="w-full pt-20">
      
      {/* HEADER */}
      <section className="bg-brand-blue py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-brand-blue mix-blend-multiply z-10"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Contacto
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-lg text-white/90 max-w-2xl mx-auto font-light"
          >
            Estamos aquí para escucharte. Ya sea que quieras ser voluntario, proponer una alianza o conocer más sobre nuestra labor.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-16">
              
              {/* Info Column */}
              <div className="lg:w-1/3 space-y-10">
                 
                 <div>
                    <h2 className="text-3xl font-display font-bold text-brand-blue mb-8">Información Institucional</h2>
                    
                    <div className="space-y-6">
                       <div className="flex items-start gap-4">
                         <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-green border border-gray-100 shrink-0 shadow-sm">
                           <MapPin className="w-5 h-5" />
                         </div>
                         <div>
                           <h4 className="font-bold text-brand-blue mb-1">Sede Principal</h4>
                           <p className="text-gray-600 text-sm">Cll 6B Nro 8 -23<br/>Barrio-Nayita/Buenaventura<br/>(Atención presencial con cita previa)</p>
                         </div>
                       </div>

                       <div className="flex items-start gap-4">
                         <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-green border border-gray-100 shrink-0 shadow-sm">
                           <Phone className="w-5 h-5" />
                         </div>
                         <div>
                           <h4 className="font-bold text-brand-blue mb-1">Línea de Atención</h4>
                           <p className="text-gray-600 text-sm">+57 3208242001</p>
                           <p className="text-brand-green text-sm font-medium mt-1">Chat disponible en WhatsApp</p>
                         </div>
                       </div>

                       <div className="flex items-start gap-4">
                         <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-green border border-gray-100 shrink-0 shadow-sm">
                           <Mail className="w-5 h-5" />
                         </div>
                         <div>
                           <h4 className="font-bold text-brand-blue mb-1">Correo Electrónico</h4>
                           <p className="text-gray-600 text-sm">fundacionselvapacifico@gmail.com</p>
                           <p className="text-gray-600 text-sm mt-1">info@fundacionselvapacifico.org</p>
                         </div>
                       </div>

                       <div className="flex items-start gap-4">
                         <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-green border border-gray-100 shrink-0 shadow-sm">
                           <Clock className="w-5 h-5" />
                         </div>
                         <div>
                           <h4 className="font-bold text-brand-blue mb-1">Horario Laboral</h4>
                           <p className="text-gray-600 text-sm">Lunes - Viernes: 8:00 AM - 5:00 PM</p>
                         </div>
                       </div>
                    </div>
                 </div>

              </div>

              {/* Form Column */}
              <div className="lg:w-2/3">
                 <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 relative">
                   {/* Decorative */}
                   <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-bl-[100px] pointer-events-none"></div>

                   <h3 className="text-2xl font-display font-bold text-brand-blue mb-6">Envíanos un mensaje</h3>
                   
                   <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Nombre completo *</label>
                          <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all" placeholder="Ej. Ana María Pérez" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Entidad / Empresa (opcional)</label>
                          <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all" placeholder="Tu organización" />
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Correo electrónico *</label>
                          <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all" placeholder="correo@ejemplo.com" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono *</label>
                          <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all" placeholder="+57 300 000 0000" required />
                        </div>
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Asunto *</label>
                        <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all" required defaultValue="">
                           <option value="" disabled>Selecciona un motivo</option>
                           <option>Información de Proyectos</option>
                           <option>Donaciones y Alianzas</option>
                           <option>Voluntariado</option>
                           <option>Otro</option>
                        </select>
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje *</label>
                        <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all resize-none" placeholder="¿En qué podemos ayudarte?" required></textarea>
                     </div>

                     <button type="submit" className="bg-brand-green hover:bg-brand-green-light text-white font-bold py-4 px-8 rounded-xl transition-colors w-full md:w-auto flex items-center justify-center gap-2 group">
                        Enviar Mensaje <Send className="w-4 h-4 group-hover:translate-x-1 mb-0.5 transition-transform" />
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
