import React from 'react';
import { BookOpen, Users, Target, Heart, GraduationCap, ChevronRight, MapPin, Mail, Phone, ArrowUpRight, Globe, LineChart, Leaf, HeartPulse, Building, Sprout, ShieldCheck, Activity, Handshake, Smile, Star, Award, TrendingUp, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import pacificoComunidad from '../assets/images/pacifico_comunidad_1780496303579.png';
import sostenibilidadSelva from '../assets/images/sostenibilidad_selva_1780496316775.png';
import obraSocialNinos from '../assets/images/obra_social_ninos_1780496330564.png';
import derechosHumanosLider from '../assets/images/derechos_humanos_lider_1780496344435.png';
import biodiversidadPacifico from '../assets/images/biodiversidad_pacifico_1780496364317.png';
import comedorComunitario from '../assets/images/comedor_comunitario_1780496378859.png';
import culturaResilienteMujeres from '../assets/images/cultura_resiliente_mujeres_1780496567655.png';
import pacificoCosta from '../assets/images/pacifico_costa_1780496708077.png';
import sostenibilidadManglares from '../assets/images/sostenibilidad_manglares_1780496722474.png';
import obraSocialBrigada from '../assets/images/obra_social_brigada_1780496736546.png';
import derechosHumanosAsamblea from '../assets/images/derechos_humanos_asamblea_1780496750114.png';
// @ts-ignore
import HTMLFlipBook from 'react-pageflip';

const Page = React.forwardRef((props: any, ref: any) => {
  return (
    <div className={`page bg-white shadow-2xl overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] ${props.className || ''}`} ref={ref}>
      <div className="page-content h-full w-full relative"> 
        {props.children}
        {/* Binding shadow effect */}
        {props.number && props.number % 2 === 0 ? (
           <div className="absolute top-0 bottom-0 right-0 w-12 pointer-events-none z-50 bg-gradient-to-l from-black/10 to-transparent"></div>
        ) : props.number ? (
           <div className="absolute top-0 bottom-0 left-0 w-12 pointer-events-none z-50 bg-gradient-to-r from-black/10 to-transparent"></div>
        ) : null}
        
        {/* Page number */}
        {props.number && (
          <div className={`absolute bottom-4 ${props.number % 2 === 0 ? 'left-6' : 'right-6'} text-[9px] font-bold text-gray-400 font-sans tracking-widest`}>
            {props.number}
          </div>
        )}
      </div>
    </div>
  );
});

export default function Blog() {
  return (
    <div className="w-full min-h-screen bg-[#111111] font-sans text-gray-800 pt-28 pb-20 flex flex-col items-center justify-center overflow-hidden relative">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0E5C3D] rounded-full blur-[150px] opacity-20"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0077B6] rounded-full blur-[150px] opacity-20"></div>
      
      <div className="text-center mb-8 px-4 relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between">
        <div className="text-left hidden md:block">
           <h1 className="text-white font-display font-medium text-2xl tracking-wide">SELVA PACÍFICO</h1>
           <p className="text-gray-400 text-xs tracking-widest uppercase">Revista Institucional</p>
        </div>
        <div className="text-center">
           <h2 className="text-xs font-bold text-[#F4B942] tracking-widest uppercase mb-2">Edición Interactiva 3D</h2>
           <p className="text-gray-400 font-light text-sm">Desliza desde las esquinas o haz clic para explorar</p>
        </div>
        <div className="text-right hidden md:block opacity-0">...</div>
      </div>

      <div className="w-full max-w-[1100px] flex justify-center relative z-10">
        <HTMLFlipBook 
          width={500} 
          height={700} 
          size="stretch" 
          minWidth={315} 
          maxWidth={500} 
          minHeight={420} 
          maxHeight={700} 
          maxShadowOpacity={0.6}
          showCover={true}
          mobileScrollSupport={true}
          className="flipbook-magazine shadow-2xl"
          usePortrait={true}
        >
          {/* PÁGINA 1: PORTADA */}
          <Page className="bg-[#082A14] text-white">
            <div className="absolute inset-0 z-0">
              <img src={pacificoComunidad} alt="Cover" className="w-full h-full object-cover opacity-60 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-[#082A14]/90"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E5C3D]/40 to-transparent mix-blend-overlay"></div>
            </div>
            
            <div className="relative z-10 flex flex-col h-full p-10 justify-between">
               <div className="flex justify-between items-start">
                  <div className="text-[#F4B942] text-[10px] font-bold tracking-widest uppercase">Vol. 01</div>
                  <div className="flex gap-1">
                     <span className="w-1 h-3 bg-[#F4B942]"></span>
                     <span className="w-1 h-3 bg-[#0077B6]"></span>
                  </div>
               </div>

               <div className="text-center">
                  <h1 className="text-5xl md:text-6xl font-display font-medium tracking-tighter leading-none mb-3">
                     SELVA<br/>PACÍFICO
                  </h1>
                  <h2 className="text-lg font-serif italic text-[#F4B942] tracking-wide mb-6">MAGAZINE</h2>
                  
                  <div className="w-full h-px bg-white/20 mb-6"></div>
                  
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/90">
                     Innovación Social para el Cambio
                  </p>
               </div>

               <div className="text-center pt-8 border-t border-white/20">
                  <p className="text-2xl font-serif text-white/90 leading-snug">
                     Transformando Vidas en el<br/>Pacífico Colombiano
                  </p>
               </div>
            </div>
          </Page>

          {/* PÁGINA 2: CARTA DEL PRESIDENTE */}
          <Page number={2} className="bg-[#f8fafc]">
             <div className="h-full flex flex-col relative overflow-hidden">
                <div className="h-1/2 w-full relative">
                   <img src={derechosHumanosLider} alt="Presidente" className="w-full h-full object-cover grayscale" />
                   <div className="absolute inset-0 bg-[#0E5C3D]/20 mix-blend-multiply"></div>
                   <div className="absolute bottom-4 left-6 text-white text-shadow-md">
                      <h3 className="font-display font-bold text-2xl">Jesús Herney Murillo</h3>
                      <p className="text-[#F4B942] text-[9px] uppercase tracking-widest font-bold">Presidente de Fundación Selva Pacífico</p>
                   </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col bg-white">
                   <div className="flex items-center gap-2 mb-4 text-[#0077B6]">
                     <BookOpen className="w-4 h-4" />
                     <span className="text-[10px] font-bold uppercase tracking-widest">Editorial</span>
                   </div>
                   
                   <h2 className="text-xl font-display font-bold leading-tight mb-4 text-gray-900 border-l-2 border-[#F4B942] pl-3">
                     "La esperanza se siembra con acciones y rigor institucional."
                   </h2>
                   
                   <div className="text-xs text-gray-600 font-light space-y-3 leading-relaxed columns-1 md:columns-1">
                     <p>El Pacífico colombiano es una región de inmensurable riqueza natural y cultural, pero también, un territorio que exige de nosotros un compromiso absoluto. La transformación social no es un concepto etéreo; es el niño que recibe nutrición adecuada, el adulto mayor que recupera su dignidad, y la comunidad que construye oportunidades sostenibles.</p>
                     <p>Nuestra labor exige empatía profunda y una gestión impecable. Con cada proyecto de inclusión y desarrollo, tejemos lazos inquebrantables con los territorios.</p>
                   </div>
                </div>
             </div>
          </Page>

          {/* PÁGINA 3: QUIÉNES SOMOS (Misión) */}
          <Page number={3} className="bg-white">
             <div className="p-8 md:p-10 h-full flex flex-col justify-center relative">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-[#0E5C3D]/5 rounded-bl-[100px]"></div>
                 
                 <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-[9px] mb-2 block">Identidad Corporativa</span>
                 <h2 className="text-4xl font-display text-gray-900 mb-8 font-extrabold uppercase tracking-tight">Quiénes Somos</h2>
                 
                 <div className="mb-10 relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-10 h-10 bg-[#0077B6]/10 rounded-full flex items-center justify-center">
                          <Target className="w-5 h-5 text-[#0077B6]" />
                       </div>
                       <h3 className="text-2xl font-bold text-[#0E5C3D]">Misión</h3>
                    </div>
                    <p className="text-sm text-gray-600 font-light leading-relaxed pl-12 border-l border-gray-100">
                      Promover los derechos de comunidades afrocolombianas, raizales y palenqueras mediante proyectos innovadores que fortalezcan su identidad cultural y desarrollo sostenible. Fortalecemos las capacidades en los territorios para garantizar condiciones de vida dignas, preservando sus tradiciones y el ecosistema.
                    </p>
                 </div>

                 <div className="w-12 h-px bg-gray-200 mx-auto my-6"></div>

                 <div className="text-center mt-4">
                    <img src={biodiversidadPacifico} className="w-full h-32 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-1000" alt="Comunidad" />
                 </div>
             </div>
          </Page>

          {/* PÁGINA 4: QUIÉNES SOMOS (Visión) */}
          <Page number={4} className="bg-[#0E5C3D] text-white">
             <div className="p-8 md:p-10 h-full flex flex-col justify-center relative">
                 
                 <div className="mb-8 relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-10 h-10 bg-[#F4B942]/10 rounded-full flex items-center justify-center">
                          <Globe className="w-5 h-5 text-[#F4B942]" />
                       </div>
                       <h3 className="text-2xl font-bold text-[#F4B942]">Visión</h3>
                    </div>
                    <p className="text-[10px] md:text-xs text-white/80 font-light leading-relaxed pl-6 border-l border-white/10 text-justify">
                      Ser reconocidos a nivel nacional e internacional como lideres en la defensa y promoción de los derechos de las comunidades afrocolombianas, raizales y palenqueras, convirtiéndonos en un referente en la transformación social y el desarrollo sostenible. Aspiramos a crear un entorno donde la equidad social, la justicia ambiental y el respecto por la diversidad cultural sean pilares fundamentales, creando futuro en estas comunidades.
                    </p>
                 </div>

                 <div className="relative z-10 w-full mb-4">
                    <h3 className="text-xs font-bold text-white mb-4 uppercase tracking-widest text-center border-b border-white/20 pb-2">Nuestros Valores</h3>
                 </div>

                 <div className="grid grid-cols-2 gap-3 relative z-10">
                     <div className="bg-white/5 p-3 rounded-lg border border-white/10 text-center">
                        <Heart className="w-5 h-5 text-[#F4B942] mx-auto mb-1.5" />
                        <h4 className="font-bold text-[9px] uppercase tracking-widest mb-1">Solidaridad</h4>
                        <p className="text-[8px] text-white/60 font-light">Apoyo constante a la comunidad.</p>
                     </div>
                     <div className="bg-white/5 p-3 rounded-lg border border-white/10 text-center">
                        <Leaf className="w-5 h-5 text-[#F4B942] mx-auto mb-1.5" />
                        <h4 className="font-bold text-[9px] uppercase tracking-widest mb-1">Sostenibilidad</h4>
                        <p className="text-[8px] text-white/60 font-light">Armonía con el medio ambiente.</p>
                     </div>
                     <div className="bg-white/5 p-3 rounded-lg border border-white/10 text-center">
                        <Scale className="w-5 h-5 text-[#F4B942] mx-auto mb-1.5" />
                        <h4 className="font-bold text-[9px] uppercase tracking-widest mb-1">Equidad</h4>
                        <p className="text-[8px] text-white/60 font-light">Justicia social e igualdad.</p>
                     </div>
                     <div className="bg-white/5 p-3 rounded-lg border border-white/10 text-center">
                        <Users className="w-5 h-5 text-[#F4B942] mx-auto mb-1.5" />
                        <h4 className="font-bold text-[9px] uppercase tracking-widest mb-1">Inclusión</h4>
                        <p className="text-[8px] text-white/60 font-light">Respeto por la diversidad.</p>
                     </div>
                 </div>

                 <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <img src="https://www.transparenttextures.com/patterns/cubes.png" alt="texture" className="w-full h-full" />
                 </div>
             </div>
          </Page>

          {/* PÁGINA 5: EJES DE IMPACTO 1 */}
          <Page number={5} className="bg-[#f0f4f2]">
             <div className="p-8 h-full flex flex-col justify-center">
                 <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-[9px] mb-4 block text-center">Nuestros Pilares</span>
                 <h2 className="text-3xl font-display font-medium text-center mb-10 text-gray-900">Ejes de Impacto</h2>
                 
                 <div className="space-y-6">
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#F4B942]/10 flex items-center justify-center shrink-0">
                          <Sprout className="w-6 h-6 text-[#F4B942]" />
                       </div>
                       <div>
                          <h3 className="font-bold text-sm text-gray-900 mb-1">Seguridad Alimentaria</h3>
                          <p className="text-[10px] text-gray-600 font-light leading-relaxed">Nutrición para la primera infancia y el desarrollo de programas de soberanía alimentaria comunitaria.</p>
                       </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#0077B6]/10 flex items-center justify-center shrink-0">
                          <GraduationCap className="w-6 h-6 text-[#0077B6]" />
                       </div>
                       <div>
                          <h3 className="font-bold text-sm text-gray-900 mb-1">Educación Infantil</h3>
                          <p className="text-[10px] text-gray-600 font-light leading-relaxed">Reducción de brechas académicas mediante talleres, formación en valores y nivelación en lectoescritura.</p>
                       </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                          <HeartPulse className="w-6 h-6 text-red-500" />
                       </div>
                       <div>
                          <h3 className="font-bold text-sm text-gray-900 mb-1">Salud Comunitaria</h3>
                          <p className="text-[10px] text-gray-600 font-light leading-relaxed">Prevención, atención básica y promoción de hábitos saludables en zonas de difícil acceso.</p>
                       </div>
                    </div>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 6: EJES DE IMPACTO 2 */}
          <Page number={6} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-center">
                 <div className="space-y-6 mt-4">
                    <div className="bg-[#f8fafc] p-5 rounded-xl border border-gray-100 flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
                          <Smile className="w-6 h-6 text-purple-600" />
                       </div>
                       <div>
                          <h3 className="font-bold text-sm text-gray-900 mb-1">Adulto Mayor</h3>
                          <p className="text-[10px] text-gray-600 font-light leading-relaxed">Dignificación de la vejez, acompañamiento psicosocial y programas integrales para el bienestar en la tercera edad.</p>
                       </div>
                    </div>

                    <div className="bg-[#f8fafc] p-5 rounded-xl border border-gray-100 flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                          <Handshake className="w-6 h-6 text-orange-500" />
                       </div>
                       <div>
                          <h3 className="font-bold text-sm text-gray-900 mb-1">Inclusión Social</h3>
                          <p className="text-[10px] text-gray-600 font-light leading-relaxed">Emprendimiento, apoyo carcelario y empoderamiento de comunidades vulnerables para cerrar brechas de desigualdad.</p>
                       </div>
                    </div>

                    <div className="bg-[#f8fafc] p-5 rounded-xl border border-gray-100 flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#0E5C3D]/10 flex items-center justify-center shrink-0">
                          <Leaf className="w-6 h-6 text-[#0E5C3D]" />
                       </div>
                       <div>
                          <h3 className="font-bold text-sm text-gray-900 mb-1">Protección Ambiental</h3>
                          <p className="text-[10px] text-gray-600 font-light leading-relaxed">Conservación de la biodiversidad marina y selva húmeda. Modelado de hábitats urbanos sostenibles y resilientes.</p>
                       </div>
                    </div>
                 </div>

                 <div className="mt-8 text-center px-4">
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest border-t border-gray-100 pt-4">Enfoque Integral 360°</p>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 7: RESTAURANTE COMUNITARIO 1 */}
          <Page number={7} className="bg-black text-white">
             <div className="relative h-full w-full">
                <img src={comedorComunitario} alt="Niños alimentación" className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 text-center">
                   <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-6 h-6 text-white" />
                   </div>
                   <h2 className="text-3xl font-display font-medium mb-2 leading-tight">Restaurante Comunitario</h2>
                   <h3 className="text-[#F4B942] text-sm font-bold tracking-widest uppercase mb-4">Corazones Felices</h3>
                   <p className="text-xs font-light text-white/80 max-w-[80%] mx-auto italic">"Alimentando Sueños, Construyendo Futuro"</p>
                </div>
             </div>
          </Page>

          {/* PÁGINA 8: RESTAURANTE COMUNITARIO 2 */}
          <Page number={8} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-center">
                 
                 <p className="text-sm text-gray-700 font-light leading-relaxed mb-6">
                   Abordamos de frente el desafío del hambre infantil en los sectores más vulnerables de Buenaventura. <strong>Corazones Felices</strong> no es solo un dispensador de alimentos, es un espacio de amor y seguimiento nutricional riguroso.
                 </p>
                 
                 <div className="grid grid-cols-2 gap-4 mb-6">
                    <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=300" className="w-full h-24 object-cover rounded shadow-sm" alt="Voluntarios" />
                    <img src="https://images.unsplash.com/photo-1511949860663-92c5c57d48a7?auto=format&fit=crop&q=80&w=300" className="w-full h-24 object-cover rounded shadow-sm" alt="Nutrición" />
                 </div>
                 
                 <ul className="space-y-3 mb-6">
                   <li className="flex items-center gap-2 text-[10px] text-gray-600 font-medium"><CheckCircle className="w-4 h-4 text-red-500" /> Intervención diaria en zonas críticas</li>
                   <li className="flex items-center gap-2 text-[10px] text-gray-600 font-medium"><CheckCircle className="w-4 h-4 text-red-500" /> Preparación bajo estándares nutricionales</li>
                   <li className="flex items-center gap-2 text-[10px] text-gray-600 font-medium"><CheckCircle className="w-4 h-4 text-red-500" /> Monitoreo de peso/talla infantil</li>
                   <li className="flex items-center gap-2 text-[10px] text-gray-600 font-medium"><CheckCircle className="w-4 h-4 text-red-500" /> Apoyo solidario de voluntarios comprometidos</li>
                 </ul>

                 <div className="bg-red-50 border border-red-100 p-4 rounded text-center">
                    <p className="text-[10px] font-bold text-red-700 italic">Un estómago vacío no puede estudiar, jugar ni reír. La seguridad alimentaria es el primer paso hacia el desarrollo.</p>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 9: ESCUELA DOMINICAL 1 */}
          <Page number={9} className="bg-[#0077B6] text-white">
             <div className="relative h-full w-full">
                <div className="absolute inset-0 opacity-20">
                   <img src={obraSocialNinos} alt="Educación" className="w-full h-full object-cover mix-blend-luminosity grayscale" />
                </div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-center text-center">
                   <div className="w-16 h-16 border-2 border-white/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-8 h-8 text-white" />
                   </div>
                   
                   <h2 className="text-3xl font-display font-bold leading-tight mb-4">Escuela Dominical</h2>
                   <div className="w-12 h-1 bg-[#F4B942] mx-auto mb-6"></div>
                   <h3 className="text-xl font-medium tracking-wide mb-8 font-serif italic text-white/90">"Todos Somos Uno"</h3>
                   
                   <p className="text-sm font-light text-white/80 leading-relaxed mb-8 border border-white/20 p-5 rounded-lg bg-[#0077B6]/50 backdrop-blur-sm">
                      Formando las mentes y corazones de los líderes del mañana a través de una pedagogía del amor, refuerzo académico y sólida educación en valores cívicos y espirituales.
                   </p>
                </div>
             </div>
          </Page>

          {/* PÁGINA 10: ESCUELA DOMINICAL 2 */}
          <Page number={10} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-center">
                 <h3 className="text-lg font-bold text-[#0077B6] uppercase tracking-widest mb-6">Ecosistema Educativo</h3>
                 
                 <div className="space-y-4">
                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded bg-[#f8fafc] flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                          <span className="text-lg font-bold text-[#0E5C3D]">01</span>
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-900 text-sm mb-1">Refuerzo Escolar</h4>
                          <p className="text-[10px] text-gray-600 leading-relaxed">Abatimos el rezago en lectoescritura y matemáticas de niños que por la violencia han interrumpido sus ciclos.</p>
                       </div>
                    </div>
                    
                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded bg-[#f8fafc] flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                          <span className="text-lg font-bold text-[#0E5C3D]">02</span>
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-900 text-sm mb-1">Enseñanza Bíblica y Valores</h4>
                          <p className="text-[10px] text-gray-600 leading-relaxed">Fomentamos el respeto, la tolerancia y el amor al prójimo como escudos ante las problemáticas del entorno.</p>
                       </div>
                    </div>

                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded bg-[#f8fafc] flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                          <span className="text-lg font-bold text-[#0E5C3D]">03</span>
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-900 text-sm mb-1">Deporte y Recreación</h4>
                          <p className="text-[10px] text-gray-600 leading-relaxed">Garantizamos su derecho al juego. Dinámicas grupales que refuerzan el trabajo en equipo y la resolución pacífica de conflictos.</p>
                       </div>
                    </div>
                 </div>
                 
                 <div className="mt-8 border-t border-gray-100 pt-4 text-center">
                    <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=400" className="w-full h-24 object-cover rounded opacity-80" alt="Aula de clase" />
                 </div>
             </div>
          </Page>

          {/* PÁGINA 11: IMPACTO SOCIAL 1 (Dashboard) */}
          <Page number={11} className="bg-[#f8fafc]">
             <div className="p-8 h-full flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-8">
                   <LineChart className="w-6 h-6 text-[#0E5C3D]" />
                   <h2 className="text-2xl font-display font-bold text-gray-900">Dashboard de Impacto</h2>
                </div>
                
                <p className="text-xs text-gray-500 font-light mb-8">Nuestros resultados operativos reflejan el alcance real y medible en el territorio del Pacífico colombiano. Datos verificados a cierre de gestión.</p>

                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 text-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-[#0077B6]/10 rounded-full translate-x-4 -translate-y-4"></div>
                      <h4 className="text-3xl font-display font-black text-[#0077B6] mb-1">500+</h4>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Familias Beneficiadas</p>
                   </div>
                   
                   <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-16 h-16 bg-[#F4B942]/10 rounded-full -translate-x-4 -translate-y-4"></div>
                      <h4 className="text-3xl font-display font-black text-[#F4B942] mb-1">100+</h4>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Niños Atendidos</p>
                   </div>
                   
                   <div className="bg-[#0E5C3D] p-4 rounded-xl shadow-lg text-center relative overflow-hidden col-span-2">
                       <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-8 translate-y-8"></div>
                       <div className="flex justify-around items-center pt-2">
                           <div>
                              <h4 className="text-3xl font-display font-black text-white mb-1">35</h4>
                              <p className="text-[9px] font-bold uppercase tracking-widest text-[#F4B942]">Comunidades</p>
                           </div>
                           <div className="w-px h-10 bg-white/20"></div>
                           <div>
                              <h4 className="text-3xl font-display font-black text-white mb-1">120</h4>
                              <p className="text-[9px] font-bold uppercase tracking-widest text-[#F4B942]">Voluntarios Activos</p>
                           </div>
                       </div>
                   </div>
                </div>
             </div>
          </Page>

          {/* PÁGINA 12: IMPACTO SOCIAL 2 */}
          <Page number={12} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-center">
                 <h3 className="text-lg font-bold text-gray-900 mb-6">Métricas de Escalabilidad</h3>
                 
                 <div className="w-full bg-gray-100 h-40 rounded-lg relative overflow-hidden mb-8 border border-gray-200">
                     {/* Estilo gráfico de barras mockeado elegantemente */}
                     <div className="absolute bottom-0 left-6 w-8 bg-[#0E5C3D] h-[40%] rounded-t-sm"></div>
                     <div className="absolute bottom-0 left-20 w-8 bg-[#0E5C3D] h-[60%] rounded-t-sm"></div>
                     <div className="absolute bottom-0 left-36 w-8 bg-[#0E5C3D] h-[75%] rounded-t-sm opacity-80"></div>
                     <div className="absolute bottom-0 right-16 w-8 bg-[#F4B942] h-[90%] rounded-t-sm shadow-[0_0_15px_rgba(244,185,66,0.5)]"></div>
                     
                     <div className="absolute flex justify-between w-full bottom-2 px-6 text-[8px] text-gray-500 font-bold uppercase tracking-widest">
                        <span>2023</span>
                        <span>2024</span>
                        <span>2025</span>
                        <span className="pr-10 text-gray-800">2026 (Proy)</span>
                     </div>
                 </div>

                 <div className="mb-6">
                    <h4 className="font-bold text-sm text-[#0077B6] flex items-center gap-2 mb-2"><Award className="w-4 h-4"/> Transparencia Operativa</h4>
                    <p className="text-[10px] text-gray-600 font-light leading-relaxed">Nuestros estados financieros y reportes de gestión están sometidos a procesos rigurosos de auditoría comunitaria y formal para asegurar que el 100% de las aportaciones llegan a su destino final.</p>
                 </div>
                 
                 <div>
                    <h4 className="font-bold text-sm text-[#0077B6] flex items-center gap-2 mb-2"><TrendingUp className="w-4 h-4"/> Expansión Territorial</h4>
                    <p className="text-[10px] text-gray-600 font-light leading-relaxed">De focos urbanos en Buenaventura a presencia estructurada en el litoral rural caucano y nariñense.</p>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 13: ALIANZAS ESTRATÉGICAS 1 */}
          <Page number={13} className="bg-[#f0f4f2]">
             <div className="p-8 h-full flex flex-col justify-center text-center">
                 <ShieldCheck className="w-10 h-10 text-[#0E5C3D] mx-auto mb-6" />
                 <span className="text-gray-500 font-bold uppercase tracking-widest text-[9px] mb-2 block">Muro Institucional</span>
                 <h2 className="text-3xl font-display font-medium text-gray-900 mb-8">Alianzas Estratégicas</h2>
                 
                 <p className="text-xs text-gray-600 font-light leading-relaxed px-4 mb-10">
                   El impacto profundo requiere esfuerzos colectivos. Hemos consolidado alianzas sólidas con el ecosistema público, privado y la sociedad civil para multiplicar resultados.
                 </p>
                 
                 <div className="flex flex-col gap-3">
                    <div className="bg-white py-3 px-4 rounded border border-gray-200 shadow-sm text-sm font-bold text-gray-800 flex items-center justify-between">
                       <span>ICBF</span> <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="bg-white py-3 px-4 rounded border border-gray-200 shadow-sm text-sm font-bold text-gray-800 flex items-center justify-between">
                       <span>UBPD (Búsqueda de Personas)</span> <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="bg-white py-3 px-4 rounded border border-gray-200 shadow-sm text-sm font-bold text-gray-800 flex items-center justify-between">
                       <span>Universidad del Pacífico</span> <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 14: ALIANZAS ESTRATÉGICAS 2 */}
          <Page number={14} className="bg-[#111111] text-white overflow-hidden">
             <div className="absolute inset-0 opacity-20">
                <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Reunión corp" />
             </div>
             
             <div className="p-8 h-full flex flex-col justify-center relative z-10">
                 <h3 className="text-lg font-bold text-[#F4B942] uppercase tracking-widest mb-6">Cooperación Internacional & ONGs</h3>
                 
                 <div className="space-y-4 mb-10">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                       <h4 className="font-bold text-sm mb-1 text-white">Onward Internacional</h4>
                       <p className="text-[10px] text-white/50">Apoyo a proyectos de alto impacto territorial.</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                       <h4 className="font-bold text-sm mb-1 text-white">Fundación Social Comunitaria Ven a Mí</h4>
                       <p className="text-[10px] text-white/50">Alianza para comedores infantiles.</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                       <h4 className="font-bold text-sm mb-1 text-white">Fundación El Despertar de las Leonas</h4>
                       <p className="text-[10px] text-white/50">Empoderamiento femenino y económico.</p>
                    </div>
                 </div>
                 
                 <div className="text-center">
                    <p className="text-[9px] text-white/60 font-light italic mb-2">Más de 50 organizaciones de base, corporaciones y consejos comunitarios articulados con nuestra visión 2030.</p>
                    <div className="w-10 h-px bg-white/20 mx-auto"></div>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 15: ODS (1-9) */}
          <Page number={15} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-start pt-12 text-center relative">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-[#00AEDB]/5 rounded-bl-[100px]"></div>
                 
                 <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-[9px] mb-2 block relative z-10">Agenda 2030</span>
                 <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4 relative z-10">Alineación con los ODS</h2>
                 
                 <p className="text-[10px] text-gray-600 font-light leading-relaxed mb-6 text-justify">
                   Nuestras intervenciones están diseñadas metodológicamente sobre los marcos multilaterales trazados por las Naciones Unidas para transformar el mundo y nuestra región pacífica.
                 </p>
                 
                 <div className="grid grid-cols-3 gap-2 relative z-10">
                    {/* ODS 1 */}
                    <div className="bg-[#E5243B] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">1</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Fin de la<br/>Pobreza</span>
                    </div>
                    {/* ODS 2 */}
                    <div className="bg-[#DDA63A] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">2</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Hambre<br/>Cero</span>
                    </div>
                    {/* ODS 3 */}
                    <div className="bg-[#4C9F38] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">3</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Salud y<br/>Bienestar</span>
                    </div>
                    {/* ODS 4 */}
                    <div className="bg-[#C5192D] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">4</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Educación<br/>de Calidad</span>
                    </div>
                    {/* ODS 5 */}
                    <div className="bg-[#FF3A21] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">5</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Igualdad de<br/>Género</span>
                    </div>
                    {/* ODS 6 */}
                    <div className="bg-[#26BDE2] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">6</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Agua Limpia<br/>Saneamiento</span>
                    </div>
                    {/* ODS 7 */}
                    <div className="bg-[#FCC30B] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">7</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Energía<br/>Asequible</span>
                    </div>
                    {/* ODS 8 */}
                    <div className="bg-[#A21942] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">8</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Trabajo<br/>Decente</span>
                    </div>
                    {/* ODS 9 */}
                    <div className="bg-[#FD6925] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">9</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Industria &<br/>Innovación</span>
                    </div>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 16: ODS (10-17) & EXPLICACIÓN */}
          <Page number={16} className="bg-white border-l border-gray-100">
             <div className="p-8 h-full flex flex-col justify-start pt-12 text-center relative">
                 <div className="grid grid-cols-3 gap-2 mb-6">
                    {/* ODS 10 */}
                    <div className="bg-[#DD1367] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">10</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Reducción<br/>Desigualdad</span>
                    </div>
                    {/* ODS 11 */}
                    <div className="bg-[#FD9D24] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">11</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Ciudades<br/>Sostenibles</span>
                    </div>
                    {/* ODS 12 */}
                    <div className="bg-[#BF8B2E] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">12</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Consumo<br/>Responsable</span>
                    </div>
                    {/* ODS 13 */}
                    <div className="bg-[#3F7E44] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">13</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Acción<br/>por el Clima</span>
                    </div>
                    {/* ODS 14 */}
                    <div className="bg-[#0A97D9] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">14</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Vida<br/>Submarina</span>
                    </div>
                    {/* ODS 15 */}
                    <div className="bg-[#56C02B] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">15</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Ecosistemas<br/>Terrestres</span>
                    </div>
                    {/* ODS 16 */}
                    <div className="bg-[#00689D] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm">
                       <span className="text-xl font-black mb-0.5 leading-none">16</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Paz y<br/>Justicia</span>
                    </div>
                    {/* ODS 17 */}
                    <div className="bg-[#19486A] text-white p-2 rounded flex flex-col items-center justify-center h-[72px] shadow-sm col-span-2">
                       <span className="text-xl font-black mb-0.5 leading-none">17</span>
                       <span className="text-[7px] font-bold uppercase tracking-tight text-center leading-[1.1]">Alianzas para lograr<br/>los Objetivos</span>
                    </div>
                 </div>
                 
                 <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-left shadow-sm">
                    <h4 className="font-bold text-xs text-gray-900 mb-2 border-b border-gray-200 pb-1 flex items-center gap-2">
                       <Globe className="w-4 h-4 text-[#00AEDB]" /> 
                       Nuestro Impacto
                    </h4>
                    <p className="text-[9px] text-gray-600 font-light leading-relaxed text-justify">
                      La Fundación Selva Pacífico avanza en la Agenda 2030 mediante intervenciones integrales. Proveemos educación y asistencia nutricional (ODS 1, 2, 4) a las comunidades vulnerables, empoderando a la vez a las mujeres afrodescendientes para la igualdad (ODS 5, 10).
                    </p>
                    <p className="text-[9px] text-gray-600 font-light leading-relaxed text-justify mt-2">
                      Paralelamente, impulsamos proyectos de rescate de manglares, acción por el clima y economía circular (ODS 13, 14, 15) como pilares de justicia ambiental, tejiendo instituciones sólidas y alianzas (ODS 16, 17) para el desarrollo sostenible de todo el litoral pacífico colombiano.
                    </p>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 17: HISTORIAS QUE TRANSFORMAN 1 */}
          <Page number={17} className="bg-[#0E5C3D] text-white">
             <div className="relative h-full w-full">
                <img src={pacificoComunidad} alt="Historia" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 pr-6">
                   <div className="inline-flex items-center gap-2 bg-[#F4B942]/20 text-[#F4B942] border border-[#F4B942]/50 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest mb-3 backdrop-blur-sm">
                      Reconstruyendo Tejido
                   </div>
                   <h2 className="text-2xl font-serif mb-2 leading-tight">"La fundación no solo nos trajo alimentos, nos devolvió el derecho a soñar."</h2>
                   <p className="text-white/70 text-[10px] italic">— Madre Comunitaria, Buenaventura</p>
                </div>
             </div>
          </Page>

          {/* PÁGINA 18: HISTORIAS QUE TRANSFORMAN 2 */}
          <Page number={18} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-center">
                 <span className="text-[#0E5C3D] font-bold uppercase tracking-widest text-[9px] mb-4 block">Historias que Transforman</span>
                 
                 <div className="space-y-6">
                    <div>
                       <h3 className="text-lg font-bold text-gray-900 mb-2">Construyendo Liderazgos</h3>
                       <p className="text-[11px] text-gray-600 font-light leading-relaxed">
                          La historia de Javier, un joven del barrio Nayita que pasó de asistir al taller de tareas, a convertirse en voluntario activo del comedor. Su evolución demuestra que cuando se rompe la cadena de hambre y se invierte en educación, surge un líder protector de su propio territorio.
                       </p>
                    </div>

                    <div className="w-12 h-px bg-gray-200"></div>

                    <div>
                       <h3 className="text-lg font-bold text-gray-900 mb-2">Cultura Resiliente</h3>
                       <p className="text-[11px] text-gray-600 font-light leading-relaxed">
                          En las comunidades de La Bocana, las mujeres sabedoras ahora dirigen emprendimientos sostenibles apoyados por Selva Pacífico. Protegen los manglares y generan ingresos, demostrando que la acción por el clima (ODS 13) tiene un fuerte componente de equidad de género.
                       </p>
                    </div>
                 </div>

                 <div className="mt-8 grid grid-cols-2 gap-3">
                     <img src={culturaResilienteMujeres} className="w-full h-32 object-cover rounded-xl shadow-sm" alt="Mujeres sabedoras" />
                     <img src={derechosHumanosLider} className="w-full h-32 object-cover rounded-xl shadow-sm" alt="Liderazgo Afrodescendiente" />
                 </div>
             </div>
          </Page>

          {/* PÁGINA 19: OBRA SOCIAL */}
          <Page number={19} className="bg-white">
             <div className="p-8 h-full flex flex-col justify-center">
                 <h3 className="text-[#0E5C3D] font-bold uppercase tracking-widest text-[9px] mb-2">Despliegue Territorial</h3>
                 <h2 className="text-3xl font-display font-bold text-gray-900 mb-6 leading-tight border-b border-gray-100 pb-4">
                    Obra Social y<br/>Derechos Humanos
                 </h2>
                 
                 <p className="text-xs text-gray-600 font-light leading-relaxed mb-6">
                    Nuestras brigadas llegan a los rincones más inaccesibles del Pacífico colombiano mediante lanchas ribereñas. Llevamos atención primaria en salud, formación ciudadana y garantizamos el acceso a derechos fundamentales (educación, registro civil y alimentación).
                 </p>
                 
                 <div className="mb-6 w-full relative">
                    <img src={obraSocialBrigada} className="w-full h-40 object-cover rounded shadow-md" alt="Brigada social" />
                    <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-[#0077B6] rounded-full flex items-center justify-center border-4 border-white">
                       <Heart className="w-6 h-6 text-white" />
                    </div>
                 </div>
                 
                 <div className="bg-[#f0f4f2] p-4 rounded text-center">
                    <p className="text-[10px] font-bold text-[#0E5C3D] italic">Llegamos donde el estado no puede y la geografía no ayuda. Salvando vidas en la profundidad de la selva.</p>
                 </div>
             </div>
          </Page>

          {/* PÁGINA 20: SOSTENIBILIDAD */}
          <Page number={20} className="bg-[#f8fafc]">
             <div className="p-8 h-full flex flex-col justify-center">
                 <h3 className="text-[#0077B6] font-bold uppercase tracking-widest text-[9px] mb-2 text-right">Protección del Ecosistema</h3>
                 <h2 className="text-3xl font-display font-medium text-gray-900 mb-6 leading-tight text-right">
                    Sostenibilidad<br/>del Entorno
                 </h2>
                 
                 <div className="grid grid-cols-2 gap-3 mb-6">
                     <img src={sostenibilidadManglares} className="w-full h-32 object-cover rounded shadow-sm" alt="Manglares" />
                     <img src={pacificoCosta} className="w-full h-32 object-cover rounded shadow-sm" alt="Costa del Pacífico" />
                 </div>
                 
                 <p className="text-[11px] text-gray-600 font-light leading-relaxed mb-6">
                    El Pacífico no se puede entender separado de su agua y su selva. Promovemos iniciativas de recuperación del manglar, educación ambiental y fomento a una pesca artesanal responsable mediante la asamblea comunitaria.
                 </p>
                 
                 <div className="flex items-center gap-4 bg-white p-4 rounded border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 bg-[#F4B942]/10 rounded-full flex items-center justify-center shrink-0">
                       <Leaf className="w-6 h-6 text-[#F4B942]" />
                    </div>
                    <div>
                       <h4 className="font-bold text-sm text-gray-900 leading-none mb-1">Voluntariado Verde</h4>
                       <p className="text-[9px] text-gray-500">Limpieza de playas y capacitación ecoturística.</p>
                    </div>
                 </div>
                 
                 <div className="mt-4">
                     <img src={derechosHumanosAsamblea} className="w-full h-24 object-cover rounded grayscale hover:grayscale-0 transition-all opacity-80" alt="Asamblea" />
                 </div>
             </div>
          </Page>

          {/* PÁGINA 21: GALERÍA COLLAGE */}
          <Page number={21} className="bg-black text-white">
             <div className="p-6 h-full flex flex-col justify-center">
                 <span className="text-white font-bold uppercase tracking-widest text-[9px] text-center mb-6 block">Memoria Fotográfica</span>
                 
                 <div className="grid grid-cols-2 gap-2 mb-2">
                    <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=300" className="w-full h-24 object-cover rounded shadow" alt="Selva" />
                    <img src="https://plus.unsplash.com/premium_photo-1661608681534-722df4f2d3bb?auto=format&fit=crop&q=80&w=300" className="w-full h-24 object-cover rounded shadow" alt="Educación" />
                 </div>
                 <div className="mb-2">
                    <img src="https://images.unsplash.com/photo-1518398046578-8cca57782e17?auto=format&fit=crop&q=80&w=600" className="w-full h-32 object-cover rounded shadow" alt="Brigadas" />
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                    <img src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&q=80&w=300" className="w-full h-24 object-cover rounded shadow" alt="Río" />
                    <img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=300" className="w-full h-24 object-cover rounded shadow" alt="Comunidad" />
                 </div>
             </div>
          </Page>

          {/* PÁGINA 22: CONTRAPORTADA */}
          <Page className="bg-[#082A14] text-white">
             <div className="absolute inset-0 z-0">
                <img src={sostenibilidadSelva} alt="Back cover" className="w-full h-full object-cover mix-blend-luminosity opacity-40 grayscale" />
                <div className="absolute inset-0 bg-[#082A14]/80"></div>
             </div>
             
             <div className="relative z-10 flex flex-col items-center justify-center h-full p-10 text-center">
                <div className="border border-white/20 p-8 bg-black/40 backdrop-blur-md rounded-2xl w-full">
                  
                  <div className="w-12 h-1 bg-[#F4B942] mx-auto mb-8"></div>
                  
                  <h2 className="text-3xl font-display mb-8 text-white leading-tight font-light italic">
                     "Cada aporte transforma una vida."
                  </h2>
                  
                  <button className="bg-[#F4B942] text-black font-bold uppercase tracking-widest text-[9px] px-6 py-3 rounded-full hover:bg-white transition-colors mb-10 w-full shadow-lg">
                    Únete al Cambio
                  </button>

                  <div className="space-y-4 text-white/80 font-light text-[10px] text-left w-fit mx-auto border-t border-white/20 pt-6">
                     <div className="flex gap-3 items-center">
                        <Phone className="w-4 h-4 text-[#F4B942] shrink-0" />
                        <div>
                           <p>+57 320 824 2001</p>
                           <p>+57 323 501 4946</p>
                        </div>
                     </div>
                     <div className="flex gap-3 items-start">
                        <MapPin className="w-4 h-4 text-[#F4B942] shrink-0 mt-0.5" />
                        <div className="leading-tight">
                           <p className="mb-1">Buenaventura – Valle del Cauca</p>
                           <p>Sede Palmira – CR 32 # 4B-109</p>
                        </div>
                     </div>
                     <div className="flex gap-3 items-center pt-2">
                        <Globe className="w-4 h-4 text-[#F4B942] shrink-0" />
                        <span className="font-bold uppercase tracking-wider text-[#F4B942]">fundacionselvapacifico.org</span>
                     </div>
                  </div>
                </div>
             </div>
          </Page>

        </HTMLFlipBook>
      </div>

    </div>
  );
}

function CheckCircle(props: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );
}
