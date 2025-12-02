import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-[kenburns_20s_infinite_alternate]"
        style={{ backgroundImage: 'url("https://angralanchas-6a7f44kn.manus.space/mUi4mZOGYce3.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-sky-300 font-medium tracking-[0.2em] text-sm md:text-lg mb-4 uppercase">
          Bem-vindo ao Paraíso
        </h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl">
          Descubra Angra dos Reis <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-white">
            A Bordo da Exclusividade
          </span>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-10 font-light">
          Aluguel de lanchas e iates de luxo com serviço premium.
          Navegue pelas águas cristalinas da Costa Verde com total conforto e segurança.
        </p>

        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="#frota" className="px-8 py-4 bg-sky-600 text-white rounded-full font-bold text-lg hover:bg-sky-700 transition-all shadow-lg hover:shadow-sky-500/30">
            Ver Nossa Frota
          </a>
          <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-sky-900 transition-all">
            Falar com Concierge
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;