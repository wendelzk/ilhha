import React from 'react';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Ricardo Silva",
      role: "Rio de Janeiro, RJ",
      text: "Experiência incrível! A lancha estava impecável e o marinheiro foi super atencioso. O churrasco a bordo foi o ponto alto do dia.",
      rating: 5,
      image: "https://picsum.photos/100/100?random=50"
    },
    {
      name: "Fernanda Costa",
      role: "São Paulo, SP",
      text: "Melhor atendimento de Angra. Desde a reserva pelo WhatsApp até o desembarque, tudo perfeito. Recomendo o roteiro das Ilhas Botinas.",
      rating: 5,
      image: "https://picsum.photos/100/100?random=51"
    },
    {
      name: "Carlos Mendes",
      role: "Belo Horizonte, MG",
      text: "Alugamos um Iate para o aniversário da minha esposa. Luxo total. O Capitão Virtual ajudou muito a escolher o modelo certo.",
      rating: 5,
      image: "https://picsum.photos/100/100?random=52"
    }
  ];

  return (
    <section className="py-24 bg-sky-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">O Que Dizem Nossos Clientes</h2>
          <p className="text-sky-200 max-w-2xl mx-auto">
            Histórias reais de dias inesquecíveis vividos no mar de Angra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-sky-800/50 backdrop-blur-sm p-8 rounded-2xl border border-sky-700/50">
              <div className="flex items-center space-x-1 mb-4 text-yellow-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sky-100 mb-6 italic leading-relaxed">"{review.text}"</p>
              <div className="flex items-center space-x-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-sky-500" />
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-xs text-sky-300">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;