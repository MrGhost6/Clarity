import { useState } from 'react';
import { ArrowLeft, Sparkles, Clock, CheckCircle, Download, Copy, Loader2, X } from 'lucide-react';
import { TaskPlan } from '../types';

interface WebAppProps {
  onClose: () => void;
}

export default function WebApp({ onClose }: WebAppProps) {
  const [goal, setGoal] = useState('');
  const [timeline, setTimeline] = useState('30');
  const [difficulty, setDifficulty] = useState('normal');
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState<TaskPlan | null>(null);
  const [showCopySuccess, setShowCopySuccess] = useState(false);

  const handleGenerate = async () => {
    if (!goal.trim()) return;

    setIsGenerating(true);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-plan`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          goal: goal,
          timeline: timeline,
          difficulty: difficulty,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate plan');
      }

      const data: TaskPlan = await response.json();
      setPlan(data);
    } catch (error) {
      console.error('Error generating plan:', error);
      alert('Failed to generate plan. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (!plan) return;

    let text = `${plan.goal}\n`;
    text += `Timeline: ${plan.timeline} | Difficulty: ${plan.difficulty} | Total: ${plan.totalTime}\n\n`;

    plan.tasks.forEach((task) => {
      text += `Step ${task.step}: ${task.title}\n`;
      text += `${task.description}\n`;
      text += `Estimated time: ${task.estimatedTime}\n\n`;
    });

    navigator.clipboard.writeText(text);
    setShowCopySuccess(true);
    setTimeout(() => setShowCopySuccess(false), 2000);
  };

  const handleReset = () => {
    setPlan(null);
    setGoal('');
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-200 z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-blue-500" />
              <span className="text-xl font-bold text-gray-900">Clarity</span>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!plan ? (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  What do you want to achieve?
                </h1>
                <p className="text-xl text-gray-600">
                  Tell us your goal, and AI will break it down into actionable steps.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
                <div className="space-y-6">
                  <div>
                    <label className="block text-lg font-semibold text-gray-900 mb-3">
                      Your Goal
                    </label>
                    <textarea
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="e.g., Build a mobile app, Start a YouTube channel, Write a book..."
                      className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg transition-all resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-3">
                        Timeline
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['7', '30', '90'].map((days) => (
                          <button
                            key={days}
                            onClick={() => setTimeline(days)}
                            className={`px-4 py-3 rounded-xl border-2 transition-all font-semibold ${
                              timeline === days
                                ? 'bg-blue-500 text-white border-blue-500'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            {days} days
                          </button>
                        ))}
                      </div>
                      <input
                        type="number"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        placeholder="Custom days"
                        className="w-full mt-2 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-3">
                        Difficulty Level
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: 'easy', label: 'Easy' },
                          { value: 'normal', label: 'Normal' },
                        ].map((level) => (
                          <button
                            key={level.value}
                            onClick={() => setDifficulty(level.value)}
                            className={`px-4 py-3 rounded-xl border-2 transition-all font-semibold ${
                              difficulty === level.value
                                ? 'bg-blue-500 text-white border-blue-500'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            {level.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={!goal.trim() || isGenerating}
                    className="w-full py-4 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2 text-lg shadow-lg"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>AI is planning your journey...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-6 h-6" />
                        <span>Generate My Plan</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-orange-500 p-8 text-white">
                  <h2 className="text-3xl font-bold mb-4">{plan.goal}</h2>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
                      <Clock className="w-5 h-5" />
                      <span>{plan.timeline}</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
                      <CheckCircle className="w-5 h-5" />
                      <span>{plan.difficulty} difficulty</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
                      <Clock className="w-5 h-5" />
                      <span>{plan.totalTime} total</span>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Action Plan</h3>
                  <div className="space-y-6">
                    {plan.tasks.map((task, index) => (
                      <div
                        key={index}
                        className="flex space-x-4 p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-all group"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">
                            {task.step}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold text-gray-900 mb-2">
                            {task.title}
                          </h4>
                          <p className="text-gray-600 mb-3 leading-relaxed">
                            {task.description}
                          </p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Clock className="w-4 h-4" />
                            <span className="font-medium">{task.estimatedTime}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-6 flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 py-4 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all hover:scale-105 flex items-center justify-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Export to PDF</span>
                  </button>
                  <button
                    onClick={handleCopyToClipboard}
                    className="flex-1 py-4 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    {showCopySuccess ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-green-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" />
                        <span>Copy to Clipboard</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleReset}
                    className="py-4 px-6 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <X className="w-5 h-5" />
                    <span>New Plan</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
