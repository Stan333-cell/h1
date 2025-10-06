import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Andrei Popescu',
    role: 'Proprietar BMW X5',
    rating: 5,
    text: 'Echipa Harman a făcut o treabă extraordinară! Mașina arată ca nouă după detailing-ul complet. Atenția la detalii și profesionalismul sunt de top. Recomand cu încredere!',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Maria Ionescu',
    role: 'Proprietar Audi A4',
    rating: 5,
    text: 'Serviciul de curățare interior este fenomenal! Au reușit să scoată toate petele din scaune și mochetă. Ozonizarea a eliminat complet mirosurile. Sunt extrem de mulțumită!',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Cristian Dumitrescu',
    role: 'Proprietar Mercedes C-Class',
    rating: 5,
    text: 'Polish-ul și ceramica aplicate de Harman au depășit toate așteptările. Mașina strălucește incredibil și apa alunecă perfect de pe caroserie. Prețul este corect pentru calitatea oferită!',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Elena Popa',
    role: 'Proprietar VW Golf',
    rating: 5,
    text: 'Serviciul de preluare și predare în zona Coresi este super convenabil. Farurile restaurate arată impecabil și acum pot trece de ITP fără probleme. Mulțumesc echipei Harman!',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Testimoniale</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Ce Spun Clienții Noștri
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Feedback real de la șoferi mulțumiți care au ales serviciile Harman Detailing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20 relative"
            >
              <Quote className="absolute top-6 right-6 text-orange-500/20" size={48} />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-orange-500"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-orange-500 fill-orange-500" size={20} />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed italic relative z-10">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-orange-600/10 to-red-600/10 border border-orange-500/30 rounded-2xl px-8 py-6">
            <div className="flex items-center justify-center gap-2 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="text-orange-500 fill-orange-500" size={28} />
              ))}
            </div>
            <p className="text-white font-bold text-2xl mb-2">5.0 / 5.0</p>
            <p className="text-gray-400">Bazat pe 500+ recenzii verificate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
