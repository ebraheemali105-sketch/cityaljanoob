import React from 'react';
import { Target, Eye, ShieldCheck, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-primary">من نحن</h2>
          <p className="text-lg text-gray-300 leading-loose">
            {COMPANY_INFO.name} هي شركة رائدة في مجال تأجير المعدات الثقيلة وتوريد العمالة الماهرة. 
            نحن نفخر بتقديم حلول متكاملة لقطاع المقاولات والإنشاءات، مع الالتزام بأعلى معايير الجودة والسلامة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Vision */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors text-center group">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-secondary group-hover:scale-110 transition-transform">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-primary">رؤيتنا</h3>
            <p className="text-gray-300">
              أن نكون الخيار الأول والشريك الاستراتيجي الأكثر موثوقية في قطاع التشييد والبناء في المملكة.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors text-center group">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-secondary group-hover:scale-110 transition-transform">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-primary">رسالتنا</h3>
            <p className="text-gray-300">
              تقديم معدات حديثة وعمالة مدربة بأسعار تنافسية، لضمان نجاح مشاريع عملائنا وكفاءة التنفيذ.
            </p>
          </div>

          {/* Values */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors text-center group">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-secondary group-hover:scale-110 transition-transform">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-primary">قيمنا</h3>
            <p className="text-gray-300">
              الأمانة، الجودة، الالتزام بالوقت، والسلامة المهنية هي ركائز عملنا الأساسية.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;