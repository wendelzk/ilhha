import React from 'react';
import BoatCard from './BoatCard.tsx';
import { Boat } from '../types.ts';

const MOCK_BOATS: Boat[] = [
  {
    id: '1',
    name: 'Phantom 303',
    type: 'Lancha',
    capacity: 10,
    price: 2500,
    location: 'Marina Verolme',
    imageUrl: 'https://cdn.bombarco.com.br/vessels/Schaefer-Yachts-Phantom-303-25-64e66a3fd902c2d0d4669444.jpeg',
    features: ['Churrasqueira', 'Som Bluetooth', 'Banheiro']
  },
  {
    id: '2',
    name: 'Real 40 Class',
    type: 'Lancha',
    capacity: 14,
    price: 4200,
    location: 'Marina Piratas',
    imageUrl: 'https://www.comprenautica.com.br/custom/domain_1/image_files/14_photo_3648.jpg',
    features: ['Ar Condicionado', 'Quarto', 'Microondas']
  },
  {
    id: '3',
    name: 'Azimut 60 Fly',
    type: 'Iate',
    capacity: 16,
    price: 15000,
    location: 'Porto Frade',
    imageUrl: 'https://image.yachtbuyer.com/w1920/h620/qh/cs580-1151-3614-1171/m1/ow-1/k44a2c273/model/photo/659300/azimut-fly-60-yacht-example-1.jpg',
    features: ['Flybridge', 'Cozinha Completa', '2 Suítes', 'Jet Ski']
  },
  {
    id: '4',
    name: 'Schaefer 510',
    type: 'Iate',
    capacity: 15,
    price: 7800,
    location: 'Marina Bracuhy',
    imageUrl: 'https://www.boatshopping.com.br/wp-content/uploads/2017/05/schaefer510_Ae%CC%81rea.jpg',
    features: ['Plataforma Submergível', 'Gourmet', 'Solário']
  },
  {
    id: '5',
    name: 'Coral 26',
    type: 'Lancha',
    capacity: 9,
    price: 1800,
    location: 'Centro',
    imageUrl: 'https://naveguetemporada.com/wp-content/uploads/2024/09/Lancha-Coral-26-Buzios-32.jpg',
    features: ['Toldo', 'Cooler', 'Som']
  },
  {
    id: '6',
    name: 'Intermarine 60',
    type: 'Iate',
    capacity: 18,
    price: 12000,
    location: 'Porto Frade',
    imageUrl: 'https://fradeconcierge.com.br/wp-content/uploads/2023/02/7ec14608-85b7-4881-89fc-67e0fb0a54be.jpg',
    features: ['Luxo Supremo', 'Tripulação Completa', 'Seabob']
  }
];

const BoatList: React.FC = () => {
  return (
    <section id="frota" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-sky-600 font-bold uppercase tracking-widest mb-2">Nossa Frota</h3>
          <h2 className="text-4xl font-playfair font-bold text-slate-800">Escolha Sua Embarcação Perfeita</h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_BOATS.map((boat) => (
            <BoatCard key={boat.id} boat={boat} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 bg-white border border-slate-200 text-slate-600 font-semibold rounded-full hover:bg-slate-100 transition-colors shadow-sm">
            Ver Todas as Embarcações
          </button>
        </div>
      </div>
    </section>
  );
};

export default BoatList;