/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

// --- CONFIGURAÇÕES EDITÁVEIS ---
const CONFIG = {
  youtubeVideoId: 'dQw4w9WgXcQ', // Substitua pelo ID do seu vídeo
  whatsappNumber: '5516999999999', // Formato internacional
  whatsappMessage: 'Olá! Gostaria de mais informações sobre o atendimento.',
  colors: {
    bg: '#0b0b0b',
    gold: '#c8a24a',
    text: '#ffffff',
  }
};

export default function App() {
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    // Preservar parâmetros UTM
    const urlParams = new URLSearchParams(window.location.search);
    const utms: Record<string, string> = {};
    
    urlParams.forEach((value, key) => {
      if (key.startsWith('utm_')) {
        utms[key] = value;
      }
    });

    // Construir mensagem final com UTMs se existirem
    let finalMessage = CONFIG.whatsappMessage;
    if (Object.keys(utms).length > 0) {
      const utmString = Object.entries(utms)
        .map(([k, v]) => `${k}=${v}`)
        .join(', ');
      finalMessage += `\n\n(Origem: ${utmString})`;
    }

    const encodedMessage = encodeURIComponent(finalMessage);
    setWhatsappUrl(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`);
  }, []);

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-6 font-sans selection:bg-[#c8a24a]/30"
      style={{ backgroundColor: CONFIG.colors.bg, color: CONFIG.colors.text }}
    >
      {/* Container Principal */}
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[420px] flex flex-col items-center space-y-8"
      >
        
        {/* Mockup do Celular */}
        <div className="relative w-full aspect-[9/19] max-w-[320px] sm:max-w-full bg-zinc-900 rounded-[3rem] p-3 border-4 border-zinc-800 shadow-2xl overflow-hidden">
          {/* Notch/Câmera */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-2xl z-10"></div>
          
          {/* Conteúdo do Vídeo */}
          <div className="w-full h-full bg-black rounded-[2.2rem] overflow-hidden relative">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${CONFIG.youtubeVideoId}?autoplay=1&mute=1&loop=1&playlist=${CONFIG.youtubeVideoId}&controls=0&modestbranding=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Botão WhatsApp */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-5 px-8 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold transition-all shadow-lg hover:shadow-[#c8a24a]/20"
          style={{ 
            backgroundColor: CONFIG.colors.gold, 
            color: CONFIG.colors.bg 
          }}
        >
          <MessageCircle className="w-6 h-6 fill-current" />
          Falar no WhatsApp
        </motion.a>

        {/* Rodapé Neutro */}
        <p className="text-xs opacity-40 text-center tracking-wide uppercase font-medium">
          Atendimento com ética, sigilo e responsabilidade.
        </p>

      </motion.main>

      {/* Estilos Globais Customizados */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          margin: 0;
          -webkit-font-smoothing: antialiased;
        }

        /* Esconder scrollbar mas manter funcionalidade */
        ::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
