import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../assets/images/regenerated_image_1779812864692.jpg';

const links = [
  { name: 'Inicio', path: '/' },
  { name: 'Quiénes Somos', path: '/quienes-somos' },
  { name: 'Equipo', path: '/equipo' },
  { name: 'Programas', path: '/programas' },
  { name: 'Impacto', path: '/impacto' },
  { name: 'Trayectoria', path: '/trayectoria' },
  { name: 'Campus Virtual', path: '/campus-virtual' },
  { name: 'Para Empresas', path: '/empresas' },
  { name: 'Voluntariado', path: '/voluntariado' },
  { name: 'Tienda', path: '/tienda' },
  { name: 'Galería', path: '/galeria' },
  { name: 'Revista', path: '/revista' },
  { name: 'Contacto', path: '/contacto' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      style={{ backgroundColor: '#ffffff' }}
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'shadow-md py-2' : 'py-4 lg:py-6 text-brand-blue'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logoImg} 
              alt="Logo Fundación Selva Pacífico" 
              className="h-14 w-auto object-contain drop-shadow-sm" 
              onError={(e) => {
                // Fallback si la imagen no se ha subido
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=150&auto=format&fit=crop";
                (e.target as HTMLImageElement).className = "w-10 h-10 rounded-full object-cover";
              }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav 
            className="hidden lg:flex items-center gap-4 xl:gap-6 flex-wrap justify-end rounded-full px-4 py-2"
            style={{ backgroundColor: '#f8f8f8' }}
          >
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] xl:text-sm font-medium transition-colors hover:text-brand-gold whitespace-nowrap ${
                  location.pathname === link.path
                    ? 'text-brand-gold'
                    : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/alianzas"
              className={`ml-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all transform hover:scale-105 whitespace-nowrap bg-brand-gold text-brand-blue hover:bg-brand-gold-light`}
            >
              Donar Ahora
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 rounded-md text-brand-blue`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    location.pathname === link.path
                      ? 'text-brand-green bg-brand-green/5'
                      : 'text-gray-700 hover:text-brand-green hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/alianzas"
                className="block mt-4 px-3 py-3 text-center rounded-md font-semibold text-brand-blue bg-brand-gold hover:bg-brand-gold-light"
              >
                Donar Ahora
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
