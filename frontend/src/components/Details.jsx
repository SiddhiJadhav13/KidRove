import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, UserCheck, Monitor, CreditCard, Rocket } from 'lucide-react';

const Details = () => {
  const details = [
    {
      title: 'Age Group',
      value: '8–14 Years',
      description: 'Specially designed curriculum for kids',
      icon: UserCheck,
      color: 'bg-kidrove-pink/10 text-kidrove-pink border-kidrove-pink/20',
      iconBg: 'bg-kidrove-pink/20',
    },
    {
      title: 'Duration',
      value: '4 Weeks',
      description: '2 live sessions per week + assignments',
      icon: Calendar,
      color: 'bg-kidrove-green/10 text-kidrove-green border-kidrove-green/20',
      iconBg: 'bg-kidrove-green/20',
    },
    {
      title: 'Learning Mode',
      value: 'Online (Live)',
      description: 'Interactive sessions from home comfort',
      icon: Monitor,
      color: 'bg-kidrove-blue/10 text-kidrove-blue border-kidrove-blue/20',
      iconBg: 'bg-kidrove-blue/20',
    },
    {
      title: 'Workshop Fee',
      value: '₹2,999',
      description: 'One-time investment, all-inclusive price',
      icon: CreditCard,
      color: 'bg-kidrove-yellow/10 text-amber-600 border-kidrove-yellow/20',
      iconBg: 'bg-kidrove-yellow/30',
    },
    {
      title: 'Start Date',
      value: '15 July 2026',
      description: 'Enroll now before batches fill up!',
      icon: Rocket,
      color: 'bg-kidrove-purple/10 text-kidrove-purple border-kidrove-purple/20',
      iconBg: 'bg-kidrove-purple/20',
    },
  ];

  return (
    <section id="details" className="py-20 bg-white relative">
      {/* Background shape */}
      <div className="absolute top-10 right-0 w-24 h-48 bg-kidrove-yellow/10 rounded-l-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Workshop Quick Overview
          </h2>
          <div className="w-24 h-1.5 bg-kidrove-orange rounded-full mx-auto mb-6" />
          <p className="text-gray-600 font-sans text-lg">
            Here are the quick details of the upcoming interactive summer session. Start your kid's tech learning adventure today!
          </p>
        </div>

        {/* Details Grid - Center-align or custom flex layout for 5 elements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-center">
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <motion.div
                key={detail.title}
                className={`p-6 rounded-3xl border-2 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 ${detail.color}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div>
                  <div className={`p-3 rounded-2xl w-fit mb-6 ${detail.iconBg}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-gray-900 font-sans font-bold text-sm uppercase tracking-wider mb-2">
                    {detail.title}
                  </h3>
                  <p className="text-2xl font-extrabold text-gray-900 leading-tight mb-2">
                    {detail.value}
                  </p>
                </div>
                <p className="text-xs text-gray-500 font-sans mt-4">
                  {detail.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Details;
