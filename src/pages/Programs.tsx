import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import imgAlimentacion from '../assets/images/program_alimentacion_infantil_1780322958065.png';
import imgEducacion from '../assets/images/program_educacion_1780322976177.png';
import imgEspiritualidad from '../assets/images/program_espiritualidad_1780322999505.png';

const programs = [
  {
    id: 1,
    title: 'Corazones Felices',
    category: 'Alimentación Infantil',
    description: 'Programa de alimentación pensado para mitigar los riesgos de desnutrición en la primera infancia, asegurando que los niños y niñas del Pacífico tengan bases sólidas para su desarrollo físico y cognitivo.',
    impact: 'Mejora en indicadores nutricionales infantiles',
    image: imgAlimentacion
  },
  {
    id: 2,
    title: 'Todos Somos Uno en Cristo',
    category: 'Educación y Espiritualidad',
    description: 'Programa que vincula la formación en valores, principios espirituales y educación integral para fomentar entornos protectores, sana convivencia y esperanza en las juventudes.',
    impact: 'Desarrollo de liderazgo positivo en jóvenes',
    image: imgEspiritualidad
  },
  {
    id: 3,
    title: 'Boutique Social',
    category: 'Dignificación',
    description: 'Sistema solidario de entrega y distribución de ropa, calzado y elementos de primera necesidad en óptimas condiciones para dignificar a familias en situación de extrema vulnerabilidad.',
    impact: 'Entrega de elementos básicos a cientos de familias',
    image: 'https://uncovercolombia.com/site/assets/files/1436/colombia-amazon-tour.jpg?1p3zfv'
  },
  {
    id: 4,
    title: 'Taller de Tareas',
    category: 'Acompañamiento Escolar',
    description: 'Centro de refuerzo escolar que brinda metodologías de estudio, apoyo en el desarrollo de tareas e intermediación psicopedagógica para evitar la deserción escolar.',
    impact: 'Retención escolar y mejora en rendimiento académico',
    image: imgEducacion
  },
  {
    id: 5,
    title: 'Saberes Ancestrales',
    category: 'Cultura Pacífico',
    description: 'Iniciativas para el rescate y transmisión intergeneracional de la medicina tradicional, oralidad, música de marimba, cantos tradicionales y prácticas culturales afrocolombianas.',
    impact: 'Preservación del patrimonio inmaterial',
    image: 'https://casalatina.co.uk/cdn/shop/articles/blog-post-covers-38_eba95f20-8205-49c7-8503-b445f8f250b7_2000x.jpg?v=1730628154'
  },
  {
    id: 6,
    title: 'Viviendas Tecnológicas',
    category: 'Vivienda Social',
    description: 'Proyectos de mejoramiento e innovación en vivienda social sostenible, usando técnicas constructivas adaptadas al clima y geografía del Pacífico.',
    impact: 'Mejora en la calidad de vida y albergue seguro',
    image: 'https://uncovercolombia.com/site/assets/files/1436/colombia-amazon-tour.jpg?1p3zfv' // using a place holder, change if needed
  },
  {
    id: 7,
    title: 'Centro MIF BIC',
    category: 'Fortalecimiento Organizacional',
    description: 'Laboratorio y centro de acompañamiento en estructuración metodológica, legal, contable y digital dirigido a fortalecer otras pequeñas organizaciones sociales de la región.',
    impact: 'Aumento de capacidades del tejido social local',
    image: 'https://www.fordfoundation.org/wp-content/uploads/2025/08/Afro-descendant_Story-Hero.jpg?w=1024'
  },
  {
    id: 8,
    title: 'Desarrollo Territorial',
    category: 'Emprendimiento y Turismo',
    description: 'Impulso a megaproyectos económicos locales, apoyando el emprendimiento comunitario, ecoturismo y cadenas de valor sostenibles propias del territorio pacífico.',
    impact: 'Generación de ingresos y autonomía económica',
    image: 'https://uncovercolombia.com/site/assets/files/1436/colombia-amazon-tour.jpg?1p3zfv'
  }
];

export default function Programs() {
  return (
    <div className="w-full pt-20">
      
      {/* HEADER */}
      <section className="bg-brand-green py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="https://uncovercolombia.com/site/assets/files/1436/colombia-amazon-tour.jpg?1p3zfv" 
            alt="Fondo verde" 
            className="w-full h-full object-cover blur-sm"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Nuestros Programas
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-white/90 max-w-3xl mx-auto font-light"
          >
            Acciones tangibles. Abordamos los desafíos del territorio mediante un enfoque integral: educación, cultura, sostenibilidad y desarrollo social.
          </motion.p>
        </div>
      </section>

      {/* PROGRAMS GRID */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {programs.map((program) => (
              <div key={program.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group">
                <div className="h-64 overflow-hidden relative">
                   <img 
                      src={program.image} 
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                   />
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-brand-blue text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                     {program.category}
                   </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                   <h2 className="text-2xl font-display font-bold text-brand-blue mb-4 group-hover:text-brand-green transition-colors">{program.title}</h2>
                   <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                     {program.description}
                   </p>
                   <div className="mt-auto pt-6 border-t border-gray-100">
                     <p className="text-sm font-semibold text-brand-gold mb-4">
                       <span className="text-gray-400 font-medium">Impacto esperado:</span><br/>
                       {program.impact}
                     </p>
                     <Link to="/alianzas" className="inline-flex items-center gap-2 text-brand-green hover:text-brand-green-light font-bold transition-colors">
                       Apoyar este proyecto <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                     </Link>
                   </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
