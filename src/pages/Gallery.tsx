import { motion } from 'motion/react';
import img1 from '../assets/images/impact_campaign_food_1780322227275.png';
import img2 from '../assets/images/impact_medical_health_1780322246773.png';
import img3 from '../assets/images/impact_nature_coast_1780322261266.png';
import img4 from '../assets/images/impact_artisans_women_1780322276464.png';
import img5 from '../assets/images/impact_building_school_1780322295762.png';
import img6 from '../assets/images/impact_culture_music_1780322315940.png';
import img7 from '../assets/images/impact_cleanup_mangrove_1780322332031.png';
import img8 from '../assets/images/impact_education_children_1780322349172.png';
import img9 from '../assets/images/impact_boat_supplies_1780322365976.png';
import img10 from '../assets/images/impact_smiling_kids_1780322382155.png';

const images = [
  { id: 1, src: img1, alt: "Comedores Comunitarios", span: "row-span-2 col-span-2 md:col-span-1" },
  { id: 2, src: img2, alt: "Brigadas de Salud", span: "col-span-2 md:col-span-1" },
  { id: 3, src: img3, alt: "Naturaleza y Costa Pacífica", span: "row-span-2 col-span-2 md:col-span-2" },
  { id: 4, src: img4, alt: "Mujeres Artesanas", span: "col-span-2 md:col-span-1" },
  { id: 5, src: img5, alt: "Construcción de Escuelas", span: "col-span-2 md:col-span-1" },
  { id: 6, src: img6, alt: "Música y Tradición", span: "row-span-2 col-span-2 md:col-span-1" },
  { id: 7, src: img7, alt: "Limpieza de Manglares", span: "col-span-2 md:col-span-1" },
  { id: 8, src: img8, alt: "Educación Rural", span: "row-span-2 col-span-2 md:col-span-1" },
  { id: 9, src: img9, alt: "Entrega de Ayudas y Donaciones", span: "col-span-2 md:col-span-1" },
  { id: 10, src: img10, alt: "Juventud del Pacífico", span: "row-span-2 col-span-2 md:col-span-2" },
];

export default function Gallery() {
  return (
    <div className="w-full pt-20">
      
      {/* HEADER */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-brand-blue">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Galería Documental
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Imágenes que reflejan la humanidad, cultura, la belleza y la fuerza resiliente del Pacífico.
          </motion.p>
        </div>
      </section>

      {/* MASONRY/GRID GALLERY */}
      <section className="py-12 bg-white pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           
           <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px]">
             {images.map((img, i) => (
               <motion.div 
                 key={img.id}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.span}`}
               >
                 <img 
                   src={img.src} 
                   alt={img.alt} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-brand-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium text-lg px-4 text-center">{img.alt}</span>
                 </div>
               </motion.div>
             ))}
           </div>

        </div>
      </section>

    </div>
  );
}
