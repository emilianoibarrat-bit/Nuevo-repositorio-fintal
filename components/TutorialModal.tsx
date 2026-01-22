
import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Volume2, Maximize, Sparkles, ShieldCheck, Zap } from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isOpen && isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#0A0E1A]/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-[#0A0E1A] w-full max-w-6xl aspect-video rounded-[48px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden relative flex flex-col animate-in zoom-in-95 duration-500">
        
        {/* Header Overlay */}
        <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-20 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-fintal-green rounded-2xl flex items-center justify-center text-white shadow-lg shadow-fintal-green/20">
              <Zap size={24} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-white font-black text-xl tracking-tight">Tour del Ecosistema FINTAL</h3>
              <p className="text-fintal-green text-[10px] font-black uppercase tracking-[0.2em]">Demostración en Vivo • 03:50</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-14 h-14 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all text-white backdrop-blur-md border border-white/10"
          >
            <X size={28} />
          </button>
        </div>

        {/* Simulated Video Content */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black">
          {/* Animated Background Placeholder for Video */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fintal-green/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 text-center max-w-2xl px-8">
            <div className="mb-10 inline-flex items-center gap-3 px-6 py-2 bg-fintal-green/10 border border-fintal-green/20 rounded-full">
               <Sparkles className="text-fintal-green w-4 h-4" />
               <span className="text-white text-xs font-bold uppercase tracking-widest">Sección: Optimización Patrimonial</span>
            </div>
            <h4 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-none">
              Tu IA analiza <span className="text-fintal-green italic">cada peso</span> en tiempo real.
            </h4>
            <p className="text-white/60 text-lg md:text-xl font-medium mb-12">
              Conecta tus cuentas bancarias y deja que nuestros algoritmos detecten fugas de capital y oportunidades de inversión que nunca antes habías visto.
            </p>
            
            {/* Fake Interface Elements floating */}
            <div className="flex justify-center gap-4 animate-bounce">
                <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-fintal-green/20 flex items-center justify-center text-fintal-green"><Zap size={16}/></div>
                    <span className="text-white font-bold text-sm">Gasto Hormiga Detectado</span>
                </div>
            </div>
          </div>
        </div>

        {/* Video Controls Bar */}
        <div className="bg-black/40 backdrop-blur-md p-8 border-t border-white/5 z-20">
          <div className="flex items-center gap-8 mb-6">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:text-fintal-green transition-colors"
            >
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
            </button>
            
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden relative group cursor-pointer">
              <div 
                className="absolute top-0 left-0 h-full bg-fintal-green shadow-[0_0_15px_rgba(0,209,60,0.8)] transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `${progress}%` }}
              ></div>
            </div>

            <div className="flex items-center gap-4 text-white/40 font-black text-[10px] tracking-widest">
                <span>{Math.floor(progress * 2.3).toString().padStart(2, '0')}:{(progress % 60).toFixed(0).padStart(2, '0')}</span>
                <span>/</span>
                <span>03:50</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex gap-4">
                <button className="p-2 text-white/60 hover:text-white transition-colors"><Volume2 size={20}/></button>
                <button className="p-2 text-white/60 hover:text-white transition-colors"><Maximize size={20}/></button>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="text-fintal-green w-4 h-4" />
                    <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">Contenido Encriptado</span>
                </div>
                <button 
                  onClick={onClose}
                  className="bg-fintal-green text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-fintal-green/20"
                >
                  Cerrar Tutorial
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialModal;
