import React from 'react';
import { EQUIPMENT_LIST, COMPANY_INFO } from '../constants';
import { MessageCircle } from 'lucide-react';

const EquipmentSection: React.FC = () => {
  const handleWhatsAppClick = (titleAr: string) => {
    const message = `مرحباً، أنا مهتم باستئجار: ${titleAr}`;
    const url = `https://wa.me/${COMPANY_INFO.phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="equipment" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-secondary mb-12 relative pb-4">
          المعدات المتاحة
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-primary rounded-full"></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EQUIPMENT_LIST.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.titleAr}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-secondary font-bold px-3 py-1 rounded-full text-sm">
                  متاح للإيجار
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3 border-b pb-3 border-gray-100">
                  <h3 className="text-xl font-bold text-secondary">{item.titleAr}</h3>
                  <h4 className="text-sm font-semibold text-gray-500 text-left">{item.titleEn}</h4>
                </div>
                
                <p className="text-gray-600 mb-2 text-sm h-10 line-clamp-2 leading-relaxed">
                  {item.descriptionAr}
                </p>
                <p className="text-gray-400 mb-6 text-xs italic h-8 line-clamp-2 text-left" dir="ltr">
                  {item.descriptionEn}
                </p>

                <button
                  onClick={() => handleWhatsAppClick(item.titleAr)}
                  className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  <MessageCircle size={20} />
                  <span>اطلب عبر واتساب</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;