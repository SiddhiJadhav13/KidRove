import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Brain, Terminal, Puzzle, Trophy, Lightbulb, Blocks } from 'lucide-react';

const Outcomes = () => {
  const outcomes = [
    {
      title: 'Understand AI Fundamentals',
      description: 'Learn how AI models work, recognise patterns, and process training inputs in simple terms.',
      icon: Brain,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      title: 'Build Simple Robotics Projects',
      description: 'Design and assemble virtual or physical micro-robot simulators to execute code.',
      icon: Blocks,
      color: 'text-orange-600 bg-orange-50 border-orange-100',
    },
    {
      title: 'Block-Based & Beginner Coding',
      description: 'Master logical workflows using Scratch, block coding, and foundational programming tags.',
      icon: Terminal,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'Develop Problem-Solving Skills',
      description: 'Break down complex challenges into smaller tasks and debug step-by-step logic cycles.',
      icon: Puzzle,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      title: 'Create Final AI-Powered Project',
      description: 'Assemble a final project using AI tools to showcase to parents and peers at graduation.',
      icon: Trophy,
      color: 'text-rose-600 bg-rose-50 border-rose-100',
    },
    {
      title: 'Logical Thinking & Creativity',
      description: 'Unleash high-level creativity by building games, logic modules, and automations.',
      icon: Lightbulb,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
  ];

  return (
    <section id="outcomes" className="py-20 bg-kidrove-bg relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute bottom-10 left-0 w-32 h-32 bg-kidrove-purple/5 rounded-r-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Your Child Will Learn
          </h2>
          <div className="w-24 h-1.5 bg-kidrove-blue rounded-full mx-auto mb-6" />
          <p className="text-gray-600 font-sans text-lg">
            Through exciting labs and gamified modules, we build skills that prepare kids for a computational future.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <motion.div
                key={outcome.title}
                className={`p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div>
                  <div className={`p-4 rounded-2xl w-fit mb-6 border ${outcome.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {outcome.title}
                  </h3>
                  <p className="text-gray-600 font-sans text-sm leading-relaxed">
                    {outcome.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2 mt-6 text-kidrove-green">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-xs font-bold font-sans uppercase tracking-wider">
                    Core Competency
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
