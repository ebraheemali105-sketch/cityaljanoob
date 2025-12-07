import React, { useState } from 'react';
import { LABOR_LIST, COMPANY_INFO } from '../constants';
import { UserCheck, Users, X } from 'lucide-react';
import { Labor } from '../types';

const LaborSection: React.FC = () => {
  const [selectedLabor, setSelectedLabor] = useState<Labor | null>(null);
  const [workerCount, setWorkerCount] = useState<number>(1);

  const openModal = (labor: Labor) => {
    setSelectedLabor(labor);
    setWorkerCount(1);
  };

  const closeModal = () => {
    setSelectedLabor(null);
  };

  const handleConfirmRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLabor) return;

    const message = `مرحباً، أرغب في طلب توريد عمالة.
الوظيفة: ${selectedLabor.title}
العدد المطلوب: ${workerCount}`;
    
    const url = `https://wa.me/${COMPANY_INFO.phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    closeModal();
  };

  return (
    <section id="labor" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-secondary mb-12 relative pb-4">
          توريد العمالة
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-primary rounded-full"></span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {LABOR_LIST.map((item) => (
            <div key={item.id} className="group relative bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100">
              <div className="h-80 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-bold text-white mb-8">{item.title}</h3>
                </div>
                {/* Floating Action Button */}
                <button
                    onClick={() => openModal(item)}
                    className="absolute bottom-4 left-4 bg-primary text-secondary p-3 rounded-full font-bold shadow-lg hover:bg-white hover:text-primary transition-colors flex items-center gap-2"
                >
                    <UserCheck size={20} />
                    <span className="text-sm">طلب الخدمة</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedLabor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-[fadeIn_0.3s_ease-out]">
            <div className="flex justify-between items-center p-5 border-b">
              <h3 className="text-xl font-bold text-secondary">
                طلب: {selectedLabor.title}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleConfirmRequest} className="p-6">
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                  <Users size={20} className="text-primary" />
                  العدد المطلوب
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={workerCount}
                  onChange={(e) => setWorkerCount(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-center text-xl font-bold"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  إرسال للواتساب
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 rounded-lg transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default LaborSection;