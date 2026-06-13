import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: 'What is the recommended age?',
      answer: 'Children aged 8–14 years can join. We customize assignments to make them suitable for their specific age range.',
    },
    {
      question: 'Do students need prior coding experience?',
      answer: 'No, the workshop is beginner-friendly. We start from the very basics of visual block coding and build upwards.',
    },
    {
      question: 'Will recordings be provided?',
      answer: 'Yes, recordings will be available after every session so students can review or catch up if they miss a class.',
    },
    {
      question: 'Is a certificate provided?',
      answer: 'Yes, all participants receive an official digital completion certificate appreciating their projects and efforts.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-kidrove-bg relative">
      {/* Decorative Blob */}
      <div className="absolute top-10 left-0 w-36 h-36 bg-kidrove-blue/5 rounded-r-full -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-kidrove-purple/10 text-kidrove-purple border border-kidrove-purple/20 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <HelpCircle className="h-4 w-4" />
            <span className="text-sm font-semibold tracking-wide uppercase font-sans">
              Common Questions
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1.5 bg-kidrove-purple rounded-full mx-auto mb-6" />
          <p className="text-gray-600 font-sans text-lg">
            Find answers to commonly asked questions about our enrollment, classes, and certification.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between font-display text-lg sm:text-xl font-bold text-gray-900 focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <div className={`p-2 rounded-full transition-colors ${
                    isOpen ? 'bg-kidrove-orange text-white' : 'bg-gray-50 text-gray-400'
                  }`}>
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 text-gray-600 font-sans text-sm leading-relaxed border-t border-gray-50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
