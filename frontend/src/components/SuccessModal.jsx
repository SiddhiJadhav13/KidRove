import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, Mail, Phone, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';

const SuccessModal = ({ isOpen, onClose, enquiryData }) => {
  useEffect(() => {
    if (isOpen) {
      // Fire confetti celebration!
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal content */}
        <motion.div
          className="relative w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl border-4 border-kidrove-green overflow-hidden z-10"
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Success Header Icon */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="bg-kidrove-green/10 text-kidrove-green p-4 rounded-3xl mb-4">
              <CheckCircle className="h-12 w-12" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              Awesome, You're Pre-Enrolled! 🎉
            </h3>
            <p className="text-sm text-gray-500 font-sans mt-2">
              We've received your enquiry. Our program coordinator will call you in 24 hours.
            </p>
          </div>

          {/* Summary Box */}
          {enquiryData && (
            <div className="bg-kidrove-bg rounded-2xl p-5 border border-gray-100 mb-6 space-y-3 font-sans text-sm">
              <p className="font-bold text-gray-800 border-b border-gray-200/50 pb-2 mb-2 uppercase tracking-wide text-xs">
                Registration Summary
              </p>
              <div className="flex items-center space-x-3 text-gray-700">
                <span className="font-semibold text-gray-500 w-16">Name:</span>
                <span className="text-gray-900 font-bold">{enquiryData.name}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="font-semibold text-gray-500 w-16">Email:</span>
                <span className="text-gray-900 break-all">{enquiryData.email}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="font-semibold text-gray-500 w-16">Phone:</span>
                <span className="text-gray-900">{enquiryData.phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700 border-t border-gray-200/50 pt-2 mt-2">
                <Calendar className="h-4 w-4 text-kidrove-orange" />
                <span className="text-xs text-gray-500">Workshop starts: <strong className="text-gray-700 font-bold">15 July 2026</strong></span>
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={onClose}
            className="w-full bg-kidrove-orange text-white hover:bg-kidrove-purple font-sans font-bold py-3.5 rounded-2xl shadow-lg hover:shadow-kidrove-orange/20 transition-all text-center"
          >
            Got It! Close Window
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SuccessModal;
