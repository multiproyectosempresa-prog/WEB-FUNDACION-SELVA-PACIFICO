import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Linkedin, MapPin, Mail, Phone, Heart } from 'lucide-react';
import logoImg from '../assets/images/regenerated_image_1779812864692.jpg';

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-white">
      {/* Social Media Banner */}
      <div className="bg-brand-gold w-full py-4 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-brand-blue">
          <span className="font-semibold text-sm sm:text-base text-center sm:text-left flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Conéctate con nuestra comunidad
          </span>
          <div className="flex items-center justify-center sm:justify-end gap-6 w-full sm:w-auto">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
              <Facebook className="w-5 h-5" />
              <span className="hidden sm:inline">Facebook</span>
            </a>
            <a href="https://www.instagram.com/fundacionselvapacifico2026/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
              <Instagram className="w-5 h-5" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <a href="https://www.youtube.com/@FUNDACIONSELVAPACIFICO" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
              <Youtube className="w-5 h-5" />
              <span className="hidden sm:inline">YouTube</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
              <Linkedin className="w-5 h-5" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <div className="pt-16 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-full shadow-lg">
                <img 
                  src={logoImg} 
                  alt="Logo Fundación Selva Pacífico" 
                  className="h-12 w-auto object-contain" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=150&auto=format&fit=crop";
                    (e.target as HTMLImageElement).className = "w-10 h-10 rounded-full object-cover";
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tight leading-none text-white">
                  Selva Pacífico
                </span>
                <span className="text-[10px] font-semibold tracking-widest uppercase text-brand-gold mt-1">
                  Fundación
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Trabajando por la transformación social, cultural, educativa y ambiental en el corazón del Pacífico colombiano.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Navegación</h3>
            <ul className="space-y-3">
              <li><Link to="/quienes-somos" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Quiénes Somos</Link></li>
              <li><Link to="/programas" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Programas y Proyectos</Link></li>
              <li><Link to="/campus-virtual" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Campus Virtual</Link></li>
              <li><Link to="/voluntariado" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Voluntariado</Link></li>
              <li><Link to="/tienda" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Tienda Solidaria</Link></li>
              <li><Link to="/impacto" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Impacto Social</Link></li>
              <li><Link to="/alianzas" className="text-gray-400 hover:text-brand-gold text-sm transition-colors">Alianzas y Donaciones</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Cll 6B Nro 8 -23, Barrio-Nayita/Buenaventura</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">+57 3208242001</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm">fundacionselvapacifico@gmail.com</span>
                  <span className="text-gray-400 text-sm">info@fundacionselvapacifico.org</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Únete al Cambio</h3>
            <p className="text-gray-400 text-sm mb-4">
              Recibe noticias sobre nuestro impacto y descubre cómo puedes ayudar.
            </p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-gold"
              />
              <button 
                type="submit"
                className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-blue font-semibold rounded-md px-4 py-2.5 text-sm transition-colors"
              >
                Suscribirme
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Fundación Selva Pacífico. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">Política de Privacidad</Link>
            <Link to="#" className="hover:text-white transition-colors">Términos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
