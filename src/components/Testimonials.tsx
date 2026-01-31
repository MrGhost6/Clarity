import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Product Manager',
    quote: 'I typed "build an app" and AI planned my whole month. This is a game-changer for anyone who feels overwhelmed by big projects.',
    rating: 5,
  },
  {
    name: 'Mike Chen',
    role: 'Entrepreneur',
    quote: 'Clarity turned my vague idea of starting a YouTube channel into a crystal-clear 30-day action plan. I\'m finally making progress!',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Writer',
    quote: 'As someone who struggles with breaking down large goals, Clarity has been absolutely invaluable. I feel more organized than ever.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Loved by goal achievers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands who have transformed chaos into clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
