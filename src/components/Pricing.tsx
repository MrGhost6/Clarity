import { Check, Sparkles } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      'Up to 3 plans per day',
      'AI task breakdown',
      'Time estimation',
      'Basic timelines',
      'Copy to clipboard',
      'Community support',
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: 'per month',
    description: 'For serious goal achievers',
    features: [
      'Unlimited plans',
      'Advanced AI breakdown',
      'PDF export',
      'Custom timelines',
      'Priority support',
      'Advanced analytics',
      'Team collaboration',
      'API access',
    ],
    cta: 'Go Pro',
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start free and upgrade when you need more power. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 ${
                tier.highlighted
                  ? 'bg-gradient-to-br from-blue-500 to-orange-500 text-white shadow-2xl scale-105'
                  : 'bg-white text-gray-900 border-2 border-gray-200'
              } transition-all duration-300 hover:scale-105`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-400 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Sparkles className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p
                  className={`text-sm ${
                    tier.highlighted ? 'text-blue-100' : 'text-gray-600'
                  } mb-4`}
                >
                  {tier.description}
                </p>
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold">{tier.price}</span>
                  <span
                    className={`ml-2 ${
                      tier.highlighted ? 'text-blue-100' : 'text-gray-600'
                    }`}
                  >
                    {tier.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        tier.highlighted ? 'text-white' : 'text-green-500'
                      }`}
                    />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  tier.highlighted
                    ? 'bg-white text-blue-500 hover:bg-gray-50 shadow-xl'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Have questions? Check out our{' '}
            <a href="#" className="text-blue-500 hover:underline">
              FAQ
            </a>{' '}
            or{' '}
            <a href="#" className="text-blue-500 hover:underline">
              contact us
            </a>
            .
          </p>
          <p className="text-sm text-gray-500">
            All plans include 14-day money-back guarantee. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
