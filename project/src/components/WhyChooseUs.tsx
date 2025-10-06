import { Award, CheckCircle, MapPin, Star } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Produse Premium',
    description: 'Folosim exclusiv produse profesionale de cea mai înaltă calitate pentru rezultate superioare'
  },
  {
    icon: CheckCircle,
    title: 'Atenție la Detalii',
    description: 'Fiecare colț al mașinii tale este tratat cu precizie și dedicare maximă'
  },
  {
    icon: MapPin,
    title: 'Preluare/Predare Coresi',
    description: 'Serviciu de ridicare și livrare a vehiculului în zona Coresi, Brașov pentru comoditatea ta'
  },
  {
    icon: Star,
    title: 'Garanție Satisfacție',
    description: 'Suntem dedicați să depășim așteptările tale la fiecare serviciu oferit'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-gray-900 to-black relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">De Ce Harman?</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            De Ce Șoferii Aleg Harman Detailing
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experiență, profesionalism și pasiune pentru perfecțiune în fiecare detaliu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 h-full hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-600 to-red-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-orange-500/50">
                    <Icon className="text-white" size={36} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">
                    {reason.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gradient-to-r from-orange-600/10 to-red-600/10 border border-orange-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
          <h3 className="text-3xl font-bold text-white mb-4">
            Peste 1000 de Clienți Mulțumiți
          </h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Ne mândrim cu servicii de calitate superioară și rezultate care depășesc așteptările. Alătură-te comunității noastre de clienți satisfăcuți!
          </p>
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="text-orange-500 fill-orange-500" size={32} />
            ))}
          </div>
          <p className="text-gray-400 mt-4">5.0 Rating bazat pe feedback-ul clienților</p>
        </div>
      </div>
    </section>
  );
}
