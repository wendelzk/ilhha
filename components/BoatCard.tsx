import React from 'react';
import { Users, Anchor, MapPin, ArrowRight } from 'lucide-react';
import { Boat } from '../types.ts';

interface BoatCardProps {
  boat: Boat;
}

const BoatCard: React.FC<BoatCardProps> = ({ boat }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img
          src={boat.imageUrl}
          alt={boat.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-800 uppercase tracking-wide">
          {boat.type}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800 group-hover:text-sky-600 transition-colors">{boat.name}</h3>
        </div>

        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin size={14} className="mr-1" />
          {boat.location}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center text-slate-600 bg-slate-50 p-2 rounded-lg">
            <Users size={18} className="text-sky-500 mr-2" />
            <span className="text-sm font-medium">{boat.capacity} Passageiros</span>
          </div>
          <div className="flex items-center text-slate-600 bg-slate-50 p-2 rounded-lg">
            <Anchor size={18} className="text-sky-500 mr-2" />
            <span className="text-sm font-medium">Marinheiro Incluso</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 uppercase font-bold">A partir de</p>
            <p className="text-xl font-bold text-sky-700">
              R$ {boat.price.toLocaleString('pt-BR')} <span className="text-sm font-normal text-slate-400">/dia</span>
            </p>
          </div>
          <button className="w-10 h-10 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-all">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BoatCard;