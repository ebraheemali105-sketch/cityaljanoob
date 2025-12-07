import React from 'react';
import { MapPin, Phone, Mail, HardHat, Code } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-gray-900 text-gray-300 border-t-4 border-primary">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Company Summary */}
          <div>
            <div className="flex items-center gap-3 mb-6 text-white">
              <HardHat className="text-primary" size={32} />
              <h3 className="text-2xl font-bold">{COMPANY_INFO.name}</h3>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              نقدم أفضل حلول المعدات والعمالة لضمان سير مشاريعكم بكل سلاسة واحترافية. تواصل معنا اليوم لتبدأ مشروعك القادم.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">
              معلومات التواصل
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1" size={20} />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary" size={20} />
                <span dir="ltr">{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary" size={20} />
                <span>{COMPANY_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">
              روابط سريعة
            </h4>
            <ul className="space-y-2">
              <li><a href="#hero" className="hover:text-primary transition-colors">الرئيسية</a></li>
              <li><a href="#equipment" className="hover:text-primary transition-colors">تأجير معدات</a></li>
              <li><a href="#labor" className="hover:text-primary transition-colors">توريد عمالة</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">من نحن</a></li>
            </ul>
          </div>

          {/* Working Hours (Example) */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">
              ساعات العمل
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>السبت - الخميس:</span>
                <span>8:00 ص - 6:00 م</span>
              </li>
              <li className="flex justify-between text-primary">
                <span>الجمعة:</span>
                <span>مغلق</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Sub Footer */}
      <div className="bg-black py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. جميع الحقوق محفوظة.
          </div>
          
          <div className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
            <Code size={16} />
            <span>تصميم وتطوير:</span>
            <a href="#" className="font-bold text-primary hover:underline">
              DevName (055xxxxxxx)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;