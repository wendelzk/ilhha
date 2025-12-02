import React from 'react';
import { Map, Anchor, Sun, Navigation, ArrowRight } from 'lucide-react';

const RouteSection: React.FC = () => {
  const routes = [
    {
      title: "Ilhas Paradisiacas",
      description: "Conheça as águas mais cristalinas e exclusivas da Costa Verde, como as Ilhas Botinas.",
      icon: <Sun className="w-6 h-6 text-sky-500" />
    },
    {
      title: "Roteiro Gastronômico",
      description: "Visite os melhores restaurantes flutuantes e aprecie frutos do mar frescos no almoço.",
      icon: <Anchor className="w-6 h-6 text-sky-500" />
    },
    {
      title: "Pôr do Sol Mágico",
      description: "Encerre o dia com um espetáculo inesquecível no mar, brindando à vida.",
      icon: <Navigation className="w-6 h-6 text-sky-500" />
    }
  ];

  return (
    <section id="roteiros" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-sky-100 rounded-full -z-10 transition-transform group-hover:scale-110"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-sky-50 rounded-full -z-10 transition-transform group-hover:scale-110 delay-75"></div>
            <img
              src="https://www.maladeaventuras.com/wp-content/uploads/2020/02/praia-dos-meros-ilha-grande-1024x732.jpg"
              alt="Vista aérea de Angra dos Reis"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover transform transition-transform duration-700 hover:scale-[1.01]"
            />
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50">
              <p className="text-sky-800 font-bold text-lg flex items-center">
                <Map size={20} className="mr-2" />
                365 Ilhas para explorar
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h3 className="text-sky-600 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
              Experiências Únicas
            </h3>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-slate-800 mb-6 leading-tight">
              Roteiros que ficam na <span className="text-sky-600">memória</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Angra dos Reis é um arquipélago de beleza inigualável.
              Nossos capitães experientes conhecem cada recanto secreto,
              garantindo que você fuja do comum e descubra a verdadeira essência da Baía da Ilha Grande com privacidade e conforto.
            </p>

            <div className="space-y-6 mb-10">
              {routes.map((route, idx) => (
                <div key={idx} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-50 transition-all duration-300 border border-transparent hover:border-slate-100 shadow-sm hover:shadow-md bg-white">
                  <div className="bg-sky-50 p-3 rounded-lg flex-shrink-0">
                    {route.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg mb-1">{route.title}</h4>
                    <p className="text-slate-500 text-sm">{route.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button className="group flex items-center px-8 py-4 bg-sky-600 text-white font-bold rounded-full hover:bg-sky-700 transition-all shadow-lg hover:shadow-sky-200">
                <span>Personalizar Meu Roteiro</span>
                <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteSection;