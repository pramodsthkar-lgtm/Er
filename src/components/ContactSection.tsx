import React from 'react';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';

export const ContactSection: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0a0a0a] transition-colors relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl border-b-2 border-golden-500 inline-block pb-2 font-bold mb-4 font-serif text-gray-900 dark:text-white">
            {t.contact}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Embed */}
          <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px] border border-gray-200 dark:border-white/10 relative group">
            <div className="absolute inset-0 bg-transparent group-hover:bg-white/5 pointer-events-none transition-colors duration-300 z-10" />
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14399.702758113426!2d80.8660305!3d25.1874981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3984af9fb2d35251%3A0xc3fecbea35db318!2sChitrakoot%20Dham%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1703666000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            />
          </div>

          {/* Contact Details */}
          <div className="flex flex-col justify-center space-y-8 bg-gray-50 dark:bg-[#121212] p-8 md:p-12 rounded-3xl border border-gray-200 dark:border-white/10">
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="flex items-start group">
              <div className="bg-golden-100 dark:bg-golden-500/10 p-4 rounded-full mr-6 text-golden-600 dark:text-golden-500 transition-all duration-300 group-hover:bg-golden-500 group-hover:text-gray-900 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{t.address}</h4>
                <p className="text-gray-500 dark:text-gray-400">Chitrakoot Dham, Uttar Pradesh 210205</p>
                <div className="text-golden-500 font-medium mt-2 flex items-center group-hover:text-golden-400 transition-colors">
                  {t.directions} <ExternalLink size={16} className="ml-1" />
                </div>
              </div>
            </a>

            <a href="tel:+917232926918" className="flex items-start group">
              <div className="bg-golden-100 dark:bg-golden-500/10 p-4 rounded-full mr-6 text-golden-600 dark:text-golden-500 transition-all duration-300 group-hover:bg-golden-500 group-hover:text-gray-900 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Call Us</h4>
                <p className="text-gray-500 dark:text-gray-400">+91 72329 26918</p>
              </div>
            </a>

            <a href="mailto:info@shyamdarbar.com" className="flex items-start group">
              <div className="bg-golden-100 dark:bg-golden-500/10 p-4 rounded-full mr-6 text-golden-600 dark:text-golden-500 transition-all duration-300 group-hover:bg-golden-500 group-hover:text-gray-900 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]">
                <Mail size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Email</h4>
                <p className="text-gray-500 dark:text-gray-400">info@shyamdarbar.com</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
