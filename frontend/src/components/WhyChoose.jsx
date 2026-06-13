import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Video, Rocket, Award, Users, Star } from 'lucide-react';

const WhyChoose = () => {
  const advantages = [
    {
      title: 'Expert Mentors',
      description: 'Instructors from premier tech backgrounds with years of kid-friendly teaching experience.',
      icon: Star,
      color: 'from-amber-400 to-orange-500',
    },
    {
      title: 'Live Interactive Sessions',
      description: 'Not recorded videos! Real-time classes where students can ask questions and clear doubts instantly.',
      icon: Video,
      color: 'from-sky-400 to-blue-600',
    },
    {
      title: 'Project-Based Learning',
      description: 'Every session covers coding practicals. Kids learn by building games and robots.',
      icon: Rocket,
      color: 'from-purple-400 to-pink-600',
    },
    {
      title: 'Certificate of Completion',
      description: 'A verified learning certificate to appreciate their hard work and show off on school resumes.',
      icon: Award,
      color: 'from-emerald-400 to-teal-600',
    },
    {
      title: 'Small Batch Size',
      description: 'Maximum 15 kids per batch ensures personalized attention and active mentoring for all.',
      icon: Users,
      color: 'from-red-400 to-rose-600',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-full w-96 h-96 bg-kidrove-pink/5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text/Intro Column */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-kidrove-green/10 text-kidrove-green border border-kidrove-green/20 rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-sm font-semibold tracking-wide uppercase font-sans">
                Best Educational Value
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
              Why Parents Trust Our AI & Robotics Classes
            </h2>
            <p className="text-gray-600 font-sans text-lg leading-relaxed mb-8">
              We focus on building actual skill competencies, encouraging curious kids to question, tinker, code, and lead in automated environments.
            </p>

            {/* Micro Graphic badge */}
            <div className="p-6 bg-kidrove-bg rounded-3xl border border-gray-100 flex items-center space-x-4">
              <div className="bg-kidrove-orange text-white p-3 rounded-2xl">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Personalized Coaching</h4>
                <p className="text-xs text-gray-500 font-sans mt-0.5">Every student is guided step by step by expert mentors.</p>
              </div>
            </div>
          </motion.div>

          {/* Cards Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <motion.div
                  key={advantage.title}
                  className={`p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden ${
                    index === advantages.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  {/* Color strip accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${advantage.color}`} />

                  <div className="flex items-start space-x-4 pt-2">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${advantage.color} text-white shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {advantage.title}
                      </h3>
                      <p className="text-gray-600 font-sans text-sm leading-relaxed">
                        {advantage.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
