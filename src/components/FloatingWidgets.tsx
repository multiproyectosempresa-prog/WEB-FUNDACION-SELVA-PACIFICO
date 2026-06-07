import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import botLogoImg from '../assets/images/regenerated_image_1779812864692.jpg';

const MESSAGES = [
  { id: 1, text: '¡Hola! Bienvenido a Fundación Selva Pacífico.', sender: 'bot' },
  { id: 2, text: '¿En qué podemos ayudarte hoy?', sender: 'bot' }
];

const QUICK_REPLIES = [
  '¿Cuáles son sus programas?',
  '¿Cómo puedo donar?',
  '¿Cómo me inscribo al campus virtual?',
  'Información de contacto'
];

export default function FloatingWidgets() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState(MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [messages, isChatOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newUserMsg = { id: Date.now(), text, sender: 'user' };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      let botReply = 'Gracias por escribirnos. Pronto un asesor te contactará.';
      
      if (text.toLowerCase().includes('contacto')) {
         botReply = 'Puedes contactarnos vía WhatsApp al +57 3208242001 o escribirnos a fundacionselvapacifico@gmail.com / info@fundacionselvapacifico.org';
      } else if (text.toLowerCase().includes('donar')) {
         botReply = 'Para donar, visita nuestra sección de Alianzas en el menú principal.';
      } else if (text.toLowerCase().includes('programas')) {
         botReply = 'Nuestros programas se enfocan en Educación de Calidad, Conservación Medioambiental, Crecimiento Económico y Rescate Cultural.';
      } else if (text.toLowerCase().includes('campus')) {
         botReply = 'Puedes ver nuestros cursos en la sección de Campus Educativo Virtual e inscribirte gratis.';
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, text: botReply, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/573208242001"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
          <path d="M12.004 0C5.378 0 0 5.378 0 12c0 2.124.551 4.12 1.517 5.862L.152 23.518l5.801-1.467A11.956 11.956 0 0012.004 24c6.626 0 12-5.378 12-12s-5.374-12-12-12zm6.208 17.185c-.26.732-1.503 1.381-2.073 1.45-.527.062-1.2.221-3.616-.777-2.9-1.2-4.757-4.14-4.9-4.331-.144-.192-1.168-1.554-1.168-2.964s.74-2.096 1.002-2.366c.26-.27.568-.337.756-.337.187 0 .375.006.536.012.176.008.38-.052.576.417.202.484.7 1.704.763 1.83.062.126.104.274.032.417-.074.144-.112.233-.221.341-.112.112-.232.247-.333.342-.112.103-.23.218-.108.428.12.21 .534.887 1.152 1.436.797.712 1.464.931 1.674 1.034.21.103.333.088.461-.06.126-.144.542-.628.69-844.144-.221.384-.221.576-.112.776.103a4.774 4.774 0 011.396.69c.334.192.557.288.638.45.08.162.08.931-.18 1.663z" />
        </svg>
      </a>

      {/* Chat Bot Button & Panel */}
      <div className="relative flex flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-16 right-0 w-[350px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col z-50 min-h-[450px]"
            >
              {/* Header */}
              <div className="bg-[#3b4a39] text-white p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1">
                    <img src={botLogoImg} alt="Bot Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">Asistente Selva Pacífico</h3>
                    <div className="flex items-center gap-1 text-xs text-white/80">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      En línea
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 p-4 overflow-y-auto bg-gray-50 max-h-[300px]">
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div 
                        className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                          msg.sender === 'user' 
                            ? 'bg-[#3b4a39] text-white rounded-tr-sm' 
                            : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Quick Replies */}
              <div className="bg-white px-4 py-2 flex gap-2 overflow-x-auto custom-scrollbar border-t border-gray-100">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleSend(reply)}
                    className="whitespace-nowrap bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full transition-colors border border-gray-200"
                  >
                    {reply}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 bg-white border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend(inputValue)}
                    placeholder="Escribe tu mensaje..."
                    className="flex-1 bg-gray-100 text-gray-800 text-sm rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#3b4a39]"
                  />
                  <button
                    onClick={() => handleSend(inputValue)}
                    disabled={!inputValue.trim()}
                    className="bg-[#3b4a39] hover:bg-[#2c372b] disabled:opacity-50 disabled:cursor-not-allowed text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  >
                    <Send className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-[#3b4a39] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
          aria-label="Abrir chat"
        >
          {isChatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
