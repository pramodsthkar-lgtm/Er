import React from 'react';
import { Facebook, Instagram, Youtube, QrCode } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';

export const Footer: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);

  return (
    <footer className="bg-[#121212] border-t border-white/10 text-gray-300 py-16 relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-golden-500 mb-4 font-serif">Shyam Darbar Restaurant</h3>
            <p className="mb-6 leading-relaxed max-w-sm text-gray-400">
              Providing an unforgettable culinary experience with authentic dishes and perfect family ambience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-golden-500 hover:text-gray-900 transition-colors text-golden-500">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-golden-500 hover:text-gray-900 transition-colors text-golden-500">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-golden-500 hover:text-gray-900 transition-colors text-golden-500">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-golden-500 transition-colors">{t.home}</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-golden-500 transition-colors">{t.menu}</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-golden-500 transition-colors">{t.about}</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-golden-500 transition-colors">{t.contact}</a></li>
            </ul>
          </div>

          {/* QR Codes integration mock */}
          <div>
            <h4 className="text-xl font-bold text-white mb-4">Digital Services</h4>
            <div className="flex space-x-6">
              <div className="text-center group">
                <div className="bg-white p-2 rounded-xl inline-block mb-3 transition-transform group-hover:scale-110 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                  <QrCode size={56} className="text-gray-900" />
                </div>
                <p className="text-xs text-gray-400">{t.viewMenuTitle}</p>
              </div>
              <div className="text-center group">
                <div className="bg-white p-2 rounded-xl inline-block mb-3 transition-transform group-hover:scale-110 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                  <QrCode size={56} className="text-gray-900" />
                </div>
                <p className="text-xs text-gray-400">{t.chatSupportTitle}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Shyam Darbar Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
