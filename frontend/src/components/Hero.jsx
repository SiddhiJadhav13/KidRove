import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Code, Sparkles, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-kidrove-yellow/10 via-white to-transparent">
      {/* Decorative Background Blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-kidrove-orange/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-40 -right-20 w-96 h-96 bg-kidrove-blue/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="lg:col-span-7 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 bg-kidrove-orange/10 text-kidrove-orange border border-kidrove-orange/20 rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-semibold tracking-wide uppercase font-sans">
                Vibrant Summer 2026 Edition
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight mb-6">
              AI & Robotics <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-kidrove-orange to-kidrove-pink">
                Summer Workshop
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Empower your child with future-ready skills through hands-on AI and Robotics projects.
              Learn coding, automation, problem-solving, and innovation in a fun, interactive online environment.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#register"
                className="w-full sm:w-auto text-center bg-kidrove-orange text-white hover:bg-kidrove-purple font-sans font-bold text-lg px-8 py-4 rounded-3xl shadow-xl hover:shadow-kidrove-orange/30 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
              >
                Enroll Now
              </a>
              <a
                href="#details"
                className="w-full sm:w-auto text-center bg-white text-gray-700 hover:text-kidrove-orange border-2 border-gray-200 hover:border-kidrove-orange/30 font-sans font-semibold text-lg px-8 py-4 rounded-3xl transition-all duration-300"
              >
                Explore Details
              </a>
            </div>

            {/* Micro Badges Grid */}
            <div className="grid grid-cols-3 gap-4 mt-10 max-w-md mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold font-display text-kidrove-orange">4.9★</span>
                <span className="text-xs text-gray-500 font-sans">Parent Rating</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold font-display text-kidrove-blue">15+</span>
                <span className="text-xs text-gray-500 font-sans">Robotics Projects</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold font-display text-kidrove-purple">1:15</span>
                <span className="text-xs text-gray-500 font-sans">Batch Size Limit</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image/Animation Section */}
          <motion.div
            className="lg:col-span-5 relative flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Background elements */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-kidrove-yellow/40 to-kidrove-purple/20 rounded-full blur-2xl opacity-70 animate-pulse" />

            {/* Main Image */}
            <div className="relative z-10 w-full max-w-[420px] aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white animate-float">
              <img
                src="/hero-robotic.png"
                alt="AI and Robotics Workshop Illustration"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badges */}
            <motion.div
              className="absolute -top-4 -left-6 z-20 bg-white shadow-xl rounded-2xl p-3 flex items-center space-x-2 border border-gray-100"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <div className="bg-kidrove-orange/10 p-2 rounded-xl text-kidrove-orange">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold font-sans">Build Robots</p>
                <p className="text-[10px] text-gray-400 font-sans">Hands-on Kits</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-6 -right-6 z-20 bg-white shadow-xl rounded-2xl p-3 flex items-center space-x-2 border border-gray-100"
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="bg-kidrove-green/10 p-2 rounded-xl text-kidrove-green">
                <Code className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold font-sans">Scratch Coding</p>
                <p className="text-[10px] text-gray-400 font-sans">Block-Based</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 left-6 z-20 bg-white shadow-xl rounded-2xl p-3 flex items-center space-x-2 border border-gray-100"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
            >
              <div className="bg-kidrove-purple/10 p-2 rounded-xl text-kidrove-purple">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold font-sans">Certificate</p>
                <p className="text-[10px] text-gray-400 font-sans">Verify Profile</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
