/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Programs from './pages/Programs';
import Impact from './pages/Impact';
import Trajectory from './pages/Trajectory';
import Gallery from './pages/Gallery';
import Donate from './pages/Donate';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import CampusVirtual from './pages/CampusVirtual';
import Empresas from './pages/Empresas';
import Volunteers from './pages/Volunteers';
import Shop from './pages/Shop';
import ScrollToTop from './components/ScrollToTop';
import FloatingWidgets from './components/FloatingWidgets';
import bannerImg from './assets/images/BANNER NUEVO.jpeg';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        {/* GLOBAL BANNER */}
        <div className="w-full">
          <img 
            src={bannerImg} 
            alt="Selva Pacífico Banner" 
            className="w-full h-auto object-cover max-h-[270px] block"
          />
        </div>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<About />} />
            <Route path="/equipo" element={<Team />} />
            <Route path="/programas" element={<Programs />} />
            <Route path="/impacto" element={<Impact />} />
            <Route path="/trayectoria" element={<Trajectory />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/alianzas" element={<Donate />} />
            <Route path="/revista" element={<Blog />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/campus-virtual" element={<CampusVirtual />} />
            <Route path="/empresas" element={<Empresas />} />
            <Route path="/voluntariado" element={<Volunteers />} />
            <Route path="/tienda" element={<Shop />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWidgets />
      </div>
    </BrowserRouter>
  );
}
