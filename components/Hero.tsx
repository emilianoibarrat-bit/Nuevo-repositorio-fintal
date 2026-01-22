
import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

interface HeroProps {
    onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    anime({
      targets: '.hero-reveal',
      translateY: [40, 0],
      opacity: [0, 1],
      delay: anime.stagger(150),
      easing: 'easeOutExpo',
      duration: 1200
    });
  }, []);

  return (
    <section ref={containerRef} className="relative pt-40 pb-32 px-6 flex flex-col items-center text-center overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-fintal-green/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-fintal-green/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="hero-reveal inline-block px-5 py-2 mb-10 rounded-full border border-fintal-green/15 bg-fintal-green/5 text-fintal-green text-[11px] font-bold uppercase tracking-[0.25em] cursor-pointer" onClick={onStart}>
        Financial Ecosystem México
      </div>

      <h1 className="hero-reveal text-6xl md:text-9xl font-black text-[#0A0E1A] leading-[0.95] mb-10 tracking-tighter max-w-5xl cursor-default">
        Domina tu <br />
        <span className="inline-block">Riqueza Juntos</span>
      </h1>

      <p className="hero-reveal text-gray-500 italic text-xl md:text-2xl max-w-3xl mb-14 leading-relaxed opacity-80 cursor-default">
        "La mejor inversión es la que haces con información, <br className="hidden md:block" />
        comunidad y tecnología."
      </p>

      <div className="hero-reveal flex flex-col sm:flex-row items-center gap-5 z-10">
        <button 
            onClick={onStart}
            className="group bg-fintal-green text-white px-10 py-5 rounded-2xl flex items-center gap-3 font-bold text-lg transition-all hover:scale-105 shadow-[0_15px_45px_-12px_rgba(0,209,60,0.6)]"
        >
          Empezar Ahora
          <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
        <button 
            onClick={onStart}
            className="bg-white text-[#0A0E1A] px-10 py-5 rounded-2xl font-bold text-lg border border-gray-100 shadow-sm hover:shadow-md transition-all hover:bg-gray-50"
        >
          Explorar Expertos
        </button>
      </div>
    </section>
  );
};

export default Hero;
