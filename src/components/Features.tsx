import { Brain, Clock, Calendar, Sliders, Download, Copy } from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: Brain,
    title: 'AI Task Breakdown',
    description: 'Type any goal and watch AI decompose it into clear, actionable steps.',
    color: 'blue',
  },
  {
    icon: Clock,
    title: 'Time Estimation',
    description: 'Get realistic time estimates for each step to plan your schedule better.',
    color: 'orange',
  },
  {
    icon: Calendar,
    title: 'Flexible Timelines',
    description: 'Choose 7 days, 30 days, or create a custom timeline that fits your pace.',
    color: 'pink',
  },
  {
    icon: Sliders,
    title: 'Difficulty Adjustment',
    description: 'Set the complexity level from easy to advanced based on your experience.',
    color: 'green',
  },
  {
    icon: Download,
    title: 'Export to PDF',
    description: 'Download your plan as a beautiful PDF to keep offline or print.',
    color: 'purple',
  },
  {
    icon: Copy,
    title: 'Quick Copy',
    description: 'Copy your entire plan to clipboard with one click for easy sharing.',
    color: 'indigo',
  },
];

const colorClasses: Record<string, { bg: string; text: string; hover: string }> = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-500', hover: 'group-hover:bg-blue-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-500', hover: 'group-hover:bg-orange-500' },
  pink: { bg: 'bg-pink-100', text: 'text-pink-500', hover: 'group-hover:bg-pink-500' },
  green: { bg: 'bg-green-100', text: 'text-green-500', hover: 'group-hover:bg-green-500' },
  purple: { bg: 'bg-gray-100', text: 'text-gray-500', hover: 'group-hover:bg-gray-500' },
  indigo: { bg: 'bg-slate-100', text: 'text-slate-500', hover: 'group-hover:bg-slate-500' },
};

export default function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything you need to stay organized
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to transform how you plan and execute your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colors = colorClasses[feature.color];
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 rounded-2xl border-2 border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-xl cursor-pointer bg-white"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${colors.bg} ${colors.hover} flex items-center justify-center mb-6 transition-all duration-300 ${
                    isHovered ? 'scale-110 rotate-3' : ''
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${colors.text} transition-all duration-300 ${
                      isHovered ? 'text-white' : ''
                    }`}
                  />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                    colors.hover.includes('blue')
                      ? 'from-blue-400 to-blue-600'
                      : colors.hover.includes('orange')
                      ? 'from-orange-400 to-orange-600'
                      : colors.hover.includes('pink')
                      ? 'from-pink-400 to-pink-600'
                      : colors.hover.includes('green')
                      ? 'from-green-400 to-green-600'
                      : 'from-gray-400 to-gray-600'
                  } rounded-b-2xl transition-all duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                ></div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gradient-to-br from-blue-50 to-orange-50 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            See the transformation yourself
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Watch how Clarity takes you from feeling overwhelmed to having a crystal-clear action plan in seconds.
          </p>
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center max-w-5xl mx-auto">
            <div className="flex-1 bg-white rounded-xl p-6 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform">
              <div className="text-left space-y-3">
                <p className="font-semibold text-red-500 mb-4">Before</p>
                <p className="text-gray-500 line-through">Overwhelmed by big goals</p>
                <p className="text-gray-500 line-through">No clear next steps</p>
                <p className="text-gray-500 line-through">Procrastination and stress</p>
                <p className="text-gray-500 line-through">Lost and unmotivated</p>
              </div>
            </div>
            <div className="text-4xl font-bold text-gray-400">→</div>
            <div className="flex-1 bg-white rounded-xl p-6 shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
              <div className="text-left space-y-3">
                <p className="font-semibold text-green-500 mb-4">After</p>
                <p className="text-gray-700">Crystal-clear action plan</p>
                <p className="text-gray-700">Step-by-step guidance</p>
                <p className="text-gray-700">Confident and motivated</p>
                <p className="text-gray-700">Making real progress</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
