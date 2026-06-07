import { motion } from 'motion/react';
import { ShoppingBag, ShoppingCart, Tag, HeartHandshake, ArrowRight, Star, Sparkles } from 'lucide-react';
import epoxyResinImg from '../assets/images/epoxy_resin_crafts_1780321726603.png';
import kelliafroImg from '../assets/images/kelliafro_products_1780321746491.png';
import soapsImg from '../assets/images/artisanal_soaps_1780321761463.png';
import porkSausagesImg from '../assets/images/pork_sausages_1780615099155.png';
import lightersImg from '../assets/images/custom_lighters_1780615113723.png';
import epoxyArtImg from '../assets/images/epoxy_art_1780615128345.png';
import productoDelMesImg from '../assets/images/producto_del_mes_1780615302492.png';

const products = [
  { id: 1, name: "Cuadros en Resina Epóxica", category: "Arte y Decoración", price: "$120.000 COP", image: epoxyArtImg, description: "Hermosos cuadros elaborados a mano combinando resina epóxica y pigmentos, creando diseños únicos." },
  { id: 2, name: "Chorizos de Cerdo Artesanales", category: "Gastronomía", price: "$25.000 COP", image: porkSausagesImg, description: "Deliciosos chorizos de cerdo elaborados con recetas tradicionales del Pacífico y empacados al vacío." },
  { id: 3, name: "Encendedores Personalizados", category: "Accesorios", price: "$15.000 COP", image: lightersImg, description: "Encendedores recargables con diseños artísticos exclusivos, ideales para regalo o uso personal." },
  { id: 4, name: "Línea Kelliafro (Cabello y Piel)", category: "Cuidado Personal", price: "$55.000 COP", image: kelliafroImg, description: "Productos especializados para el cuidado del cabello afro y la piel. Ingredientes 100% naturales." },
  { id: 5, name: "Jabones de Sávila, Arroz y Avena", category: "Cuidado Personal", price: "$20.000 COP", image: soapsImg, description: "Jabones artesanales naturales con sávila para hidratar, arroz para limpiar y avena para exfoliar." },
  { id: 6, name: "Artesanías en Resina", category: "Artesanías", price: "$85.000 COP", image: epoxyResinImg, description: "Piezas decorativas hechas con resina epóxica y madera reciclada del Pacífico." },
  { id: 7, name: "Canasto de Werregue Tradicional", category: "Artesanías", price: "$150.000 COP", image: "https://images.unsplash.com/photo-1590725140246-200c87f3dd6c?auto=format&fit=crop&w=800&q=80", description: "Tejido a mano por mujeres artesanas. Cada canasto cuenta una historia de preservación cultural." },
  { id: 8, name: "Café Especial de Origen Pacífico", category: "Gastronomía", price: "$45.000 COP", image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=800&q=80", description: "Café cultivado con prácticas sostenibles. Notas de sabor que reflejan la riqueza de nuestra tierra." },
  { id: 9, name: "Camiseta 'Corazón Pacífico'", category: "Moda con Propósito", price: "$60.000 COP", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", description: "100% algodón orgánico. Con tu compra garantizas un día de alimentación para un niño del programa." },
  { id: 10, name: "Taza de Cerámica Artesanal", category: "Hogar", price: "$28.000 COP", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80", description: "Taza elaborada y pintada a mano con motivos inspirados en la naturaleza del Pacífico colombiano." },
  { id: 11, name: "Pulsera Tejida a Mano", category: "Accesorios", price: "$18.000 COP", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80", description: "Colorida pulsera trenzada con hilos de algodón y detalles en semillas de tagua." },
  { id: 12, name: "Bolso Ecológico de Macramé", category: "Moda con Propósito", price: "$75.000 COP", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80", description: "Práctico bolso tejido en macramé ideal para el día a día. Fuerte y completamente biodegradable." },
  { id: 13, name: "Miel de Abejas Natural", category: "Gastronomía", price: "$35.000 COP", image: "https://images.unsplash.com/photo-1587049352847-4d4b126a71dc?auto=format&fit=crop&w=800&q=80", description: "Miel de recolección silvestre, pura y sin conservantes añadidos." },
  { id: 14, name: "Chocolate Artesanal 70%", category: "Gastronomía", price: "$22.000 COP", image: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=800&q=80", description: "Barras de chocolate oscuro con cacao nativo y un toque de caña de azúcar." },
  { id: 15, name: "Termo Metálico Ecológico", category: "Accesorios", price: "$40.000 COP", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80", description: "Lleva tus bebidas a todos lados sin usar plásticos. Conserva el calor y el frío." },
  { id: 16, name: "Libreta de Notas Ecológica", category: "Papelería", price: "$15.000 COP", image: "https://images.unsplash.com/photo-1531346878377-a541e4a115fc?auto=format&fit=crop&w=800&q=80", description: "Libreta hecha con papel reciclado, perfecta para plasmar todas tus grandes ideas." },
  { id: 17, name: "Aceite de Coco Puro", category: "Cuidado Personal", price: "$30.000 COP", image: "https://images.unsplash.com/photo-1611531776535-64f43401569e?auto=format&fit=crop&w=800&q=80", description: "Ideal para hidratación de la piel y el cabello, extraído en frío artesanalmente." },
  { id: 18, name: "Juego de Posavasos en Madera", category: "Hogar", price: "$25.000 COP", image: "https://images.unsplash.com/photo-1582046162235-9d32483d3ff8?auto=format&fit=crop&w=800&q=80", description: "Set de 4 posavasos pulidos y tratados para resistir humedad." },
  { id: 19, name: "Sal Marina con Especias", category: "Gastronomía", price: "$18.000 COP", image: "https://images.unsplash.com/photo-1507048331197-7e4ac81122cf?auto=format&fit=crop&w=800&q=80", description: "Mezcla natural de sal de mar, hierbas aromáticas y ají dulce panca." },
  { id: 20, name: "Velas Aromáticas Botánicas", category: "Hogar", price: "$32.000 COP", image: "https://images.unsplash.com/photo-1603006905003-cb44c77c6888?auto=format&fit=crop&w=800&q=80", description: "Velas de cera de soja con delicados aromas cítricos y maderosos." }
];

export default function Shop() {
  return (
    <div className="w-full pt-20">
      
      {/* HEADER */}
      <section className="bg-brand-blue py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2000&q=80" 
            alt="Tienda Solidaria" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="mx-auto w-16 h-16 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mb-6 border border-brand-gold/30"
          >
             <ShoppingBag className="w-8 h-8" />
          </motion.div>
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
          >
            Tienda Solidaria
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Todos nuestros emprendimientos son amigables con el medio ambiente, impulsamos la economía circular y los negocios verdes, comprometidos con la responsabilidad social empresarial. Productos con propósito. Un porcentaje de las ganancias se destina a financiar nuestros programas sociales y apoyar directamente a los productores locales del Pacífico.
          </motion.p>
        </div>
      </section>

      {/* FILTER & CATEGORIES (Visual Only) */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-[72px] lg:top-[88px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center justify-center gap-4 flex-wrap">
              <button className="px-6 py-2 rounded-full bg-brand-blue text-white font-medium text-sm">Todos los productos</button>
              <button className="px-6 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 font-medium text-sm transition-colors">Artesanías</button>
              <button className="px-6 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 font-medium text-sm transition-colors">Cuidado Personal</button>
              <button className="px-6 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 font-medium text-sm transition-colors">Gastronomía</button>
              <button className="px-6 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 font-medium text-sm transition-colors">Moda con Propósito</button>
           </div>
        </div>
      </section>

      {/* PRODUCTO DEL MES */}
      <section className="py-16 bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-gradient-to-r from-[#082A14] to-brand-blue rounded-[2.5rem] p-8 md:p-14 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center"></div>
             
             {/* Info */}
             <div className="lg:w-1/2 relative z-10 text-white order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-brand-gold border border-brand-gold/30 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-8 shadow-sm">
                   <Star className="w-4 h-4 fill-brand-gold text-brand-gold" /> Producto del Mes - Oferta Exclusiva
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Tabla Artesanal en Resina Epóxica</h2>
                <div className="flex items-center gap-4 mb-8">
                   <span className="text-3xl font-bold font-display text-brand-gold">$120.000 COP</span>
                   <span className="text-xl text-white/50 line-through">$180.000 COP</span>
                </div>
                <p className="text-lg text-white/80 font-light mb-10 max-w-lg leading-relaxed">
                  Lleva a tu hogar una pieza única elaborada por artesanos del Pacífico. Combina madera reciclada de origen sostenible con resina epóxica de alta calidad en tonos inspirados en nuestro mar.
                </p>
                <div className="flex gap-4">
                  <button className="bg-brand-gold hover:bg-white text-brand-blue px-8 py-4 rounded-xl font-bold transition-all shadow-xl flex items-center gap-3">
                     <ShoppingCart className="w-5 h-5" /> Añadir a mi carrito
                  </button>
                </div>
             </div>

             {/* Imagen Grande */}
             <div className="lg:w-1/2 relative z-10 order-1 lg:order-2 w-full max-w-lg lg:max-w-none">
                <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white/10 rotate-2 hover:rotate-0 transition-transform duration-500">
                   <div className="absolute top-4 right-4 bg-brand-gold text-brand-blue font-black py-2 px-4 rounded-xl shadow-lg z-20 flex items-center gap-2 -rotate-6 transform origin-bottom-right">
                     <Sparkles className="w-5 h-5" /> -30% DESC
                   </div>
                   <img 
                     src={productoDelMesImg} 
                     alt="Producto del Mes - Tabla de Resina" 
                     className="w-full h-full object-cover" 
                   />
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group flex flex-col">
                   <div className="aspect-square overflow-hidden relative bg-gray-100">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute top-4 left-4 bg-brand-gold text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                         {product.category}
                      </div>
                      {/* Hover Overlay Button */}
                      <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none"></div>
                   </div>
                   
                   <div className="p-8 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-3 gap-4">
                         <h3 className="text-xl font-display font-bold text-brand-blue leading-tight group-hover:text-brand-green transition-colors">
                           {product.name}
                         </h3>
                         <span className="font-bold text-brand-green whitespace-nowrap bg-brand-green/10 px-3 py-1 rounded-md text-sm">
                           {product.price}
                         </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed">
                        {product.description}
                      </p>
                      
                      <button className="w-full border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white font-semibold py-3.5 rounded-xl transition-colors flex justify-center items-center gap-2 group-hover:border-transparent group-hover:bg-brand-blue group-hover:text-white">
                         <ShoppingCart className="w-5 h-5" />
                         Añadir al carrito
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* IMPACT CALL TO ACTION */}
      <section className="py-24 bg-brand-green text-white relative overflow-hidden">
         <div className="absolute inset-0 z-0 opacity-10">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
               <path d="M0,0 C30,40 70,60 100,0 L100,100 L0,100 Z" fill="currentColor"></path>
            </svg>
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <HeartHandshake className="w-16 h-16 mx-auto mb-8 text-brand-gold" />
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Cada compra equivale a desarrollo</h2>
            <div className="bg-[#F4B942]/10 border border-[#F4B942] rounded-full px-6 md:px-8 py-3 inline-block mb-8 shadow-[0_0_15px_rgba(244,185,66,0.3)]">
              <p className="text-[#F4B942] font-black tracking-widest text-lg md:text-2xl uppercase">
                ¡Piénsalo, no es solo una compra, es un apoyo!
              </p>
            </div>
            <p className="text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed mb-10">
              Al adquirir nuestros productos, no solo llevas contigo un pedazo de la riqueza cultural del Pacífico, sino que garantizas la sostenibilidad financiera de nuestros comedores infantiles y talleres educativos por un año más.
            </p>
            <button className="bg-brand-gold hover:bg-brand-gold-light text-brand-blue px-8 py-4 rounded-full font-bold transition-all shadow-lg flex items-center gap-2 mx-auto uppercase tracking-wide text-sm">
              Conoce nuestro impacto <ArrowRight className="w-4 h-4" />
            </button>
         </div>
      </section>

    </div>
  );
}
