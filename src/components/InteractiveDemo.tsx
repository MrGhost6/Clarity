import { useState } from 'react';
import { Sparkles, Clock, CheckCircle, Loader2 } from 'lucide-react';

const sampleGoals = [
  'Build a mobile app',
  'Learn Python programming',
  'Start a YouTube channel',
  'Write a book',
  'Launch an online business',
];

const demoResults = {
  goal: 'Build a mobile app',
  timeline: '30 days',
  difficulty: 'normal',
  totalTime: '120 hours',
  tasks: [
    {
      step: 1,
      title: 'Research and Planning',
      description: 'Define app concept, target audience, and core features. Research competitors and create wireframes.',
      estimatedTime: '8 hours',
    },
    {
      step: 2,
      title: 'Choose Technology Stack',
      description: 'Select framework (React Native, Flutter, or native). Set up development environment and tools.',
      estimatedTime: '6 hours',
    },
    {
      step: 3,
      title: 'Design UI/UX',
      description: 'Create detailed mockups, design system, and user flow diagrams. Focus on intuitive navigation.',
      estimatedTime: '16 hours',
    },
    {
      step: 4,
      title: 'Build Core Features',
      description: 'Develop main functionality, implement navigation, and create essential screens.',
      estimatedTime: '40 hours',
    },
    {
      step: 5,
      title: 'Backend Integration',
      description: 'Set up database, API endpoints, authentication, and data synchronization.',
      estimatedTime: '24 hours',
    },
    {
      step: 6,
      title: 'Testing and QA',
      description: 'Conduct thorough testing on multiple devices, fix bugs, and optimize performance.',
      estimatedTime: '16 hours',
    },
    {
      step: 7,
      title: 'Deployment',
      description: 'Prepare app store listings, submit to App Store/Play Store, and launch marketing.',
      estimatedTime: '10 hours',
    },
  ],
};

export default function InteractiveDemo() {
  const [selectedGoal, setSelectedGoal] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowResults(true);
    }, 2000);
  };

  const handleReset = () => {
    setShowResults(false);
    setSelectedGoal('');
  };

  return (
    <section id="demo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Try it yourself
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how Clarity breaks down any goal into actionable steps in seconds.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {!showResults ? (
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-3xl p-8 md:p-12">
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  What do you want to achieve?
                </label>
                <input
                  type="text"
                  value={selectedGoal}
                  onChange={(e) => setSelectedGoal(e.target.value)}
                  placeholder="e.g., Launch a podcast, Learn web development..."
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg transition-all"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Or try a sample goal:
                </label>
                <div className="flex flex-wrap gap-2">
                  {sampleGoals.map((goal, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedGoal(goal)}
                      className="px-4 py-2 bg-white rounded-full border-2 border-gray-200 hover:border-blue-500 hover:text-blue-500 transition-all duration-300 text-sm"
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!selectedGoal || isLoading}
                className="w-full py-4 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating your plan...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Plan</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-orange-500 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{demoResults.goal}</h3>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{demoResults.timeline} timeline</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>{demoResults.totalTime} total time</span>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="space-y-6">
                    {demoResults.tasks.map((task, index) => (
                      <div
                        key={index}
                        className="flex space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold group-hover:bg-blue-500 group-hover:text-white transition-all">
                            {task.step}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {task.title}
                          </h4>
                          <p className="text-gray-600 text-sm mb-2">
                            {task.description}
                          </p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Clock className="w-4 h-4" />
                            <span>{task.estimatedTime}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-6 flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all">
                    Export to PDF
                  </button>
                  <button className="flex-1 py-3 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all">
                    Copy to Clipboard
                  </button>
                  <button
                    onClick={handleReset}
                    className="py-3 px-6 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all"
                  >
                    Try Another
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
