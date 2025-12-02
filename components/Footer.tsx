import React from 'react';
import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">ANGRA<span className="text-sky-500">LANCHAS</span></h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              A maior e mais exclusiva frota de lanchas e iates de Angra dos Reis. 
              Transformando seus dias de folga em memórias eternas desde 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-sky-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-sky-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-sky-500 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Navegação</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-sky-500 transition-colors">Início</a></li>
              <li><a href="#frota" className="hover:text-sky-500 transition-colors">Nossa Frota</a></li>
              <li><a href="#roteiros" className="hover:text-sky-500 transition-colors">Roteiros Exclusivos</a></li>
              <li><a href="#sobre" className="hover:text-sky-500 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-sky-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-sky-500 mt-0.5" />
                <span>Marina Piratas, Loja 10<br/>Angra dos Reis - RJ</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-sky-500" />
                <span>(24) 99999-9999</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-sky-500" />
                <span>contato@angralanchas.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-xs text-slate-400 mb-4">Receba ofertas exclusivas e dicas de roteiros.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
              />
              <button className="bg-sky-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-sky-700 transition-colors">
                Inscrever-se
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Angra Lanchas. Todos os direitos reservados. Clone conceitual criado com React e Gemini.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;