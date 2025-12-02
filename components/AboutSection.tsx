import React from 'react';
import { Award, Shield, Heart, Clock } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-slate-800/50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
            <h3 className="text-sky-400 font-bold uppercase tracking-widest mb-2">Nossa Essência</h3>
            <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-6">Por que escolher a Angra Lanchas?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Mais do que aluguel de barcos, proporcionamos momentos de felicidade e desconexão no paraíso.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-sky-500 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors shadow-lg">
              <Award className="w-7 h-7 text-sky-400 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Frota Premium</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Embarcações rigorosamente vistoriadas, modernas e com manutenção preventiva em dia.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-sky-500 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors shadow-lg">
              <Shield className="w-7 h-7 text-sky-400 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Segurança Total</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Marinheiros habilitados pela Marinha e equipamentos de salvatagem completos a bordo.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-sky-500 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors shadow-lg">
              <Heart className="w-7 h-7 text-sky-400 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Serviço Humanizado</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Concierge dedicado para organizar churrasco, bebidas e roteiro personalizado para você.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-sky-500 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors shadow-lg">
              <Clock className="w-7 h-7 text-sky-400 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Pontualidade</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Seu tempo é precioso. Garantimos a embarcação pronta e limpa no horário combinado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;