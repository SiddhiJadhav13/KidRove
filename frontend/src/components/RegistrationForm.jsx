import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { submitEnquiry } from '../services/api';
import SuccessModal from './SuccessModal';
import { User, Mail, Phone, Loader2, Sparkles } from 'lucide-react';

const RegistrationForm = () => {
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [successData, setSuccessData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setSubmitError(null);
    try {
      const response = await submitEnquiry(data);
      if (response.success) {
        setSuccessData(data);
        setIsModalOpen(true);
        reset();
      } else {
        setSubmitError(response.message || 'Submission failed. Please check inputs.');
      }
    } catch (error) {
      setSubmitError(error.message || 'Failed to connect to backend server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="py-20 bg-white relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-20 left-10 w-48 h-48 bg-kidrove-orange/5 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-kidrove-blue/5 rounded-full blur-2xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Information Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 bg-kidrove-orange/10 text-kidrove-orange border border-kidrove-orange/20 rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold tracking-wide uppercase font-sans">
                Limited Seats Available
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
              Register Your Child Today & Save <span className="text-kidrove-orange">₹1,000</span>
            </h2>
            <p className="text-gray-600 font-sans text-lg mb-8 leading-relaxed">
              Fill out this simple form to reserve your spot. Our team will contact you to discuss batch timings, prerequisite kits, and finalize enrollment.
            </p>

            {/* Quick Benefits List */}
            <div className="space-y-4 font-sans">
              <div className="flex items-center space-x-3">
                <div className="bg-kidrove-orange/15 text-kidrove-orange p-1.5 rounded-full">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">100% Refund guarantee in 1st week</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-kidrove-orange/15 text-kidrove-orange p-1.5 rounded-full">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Interactive WhatsApp group for class help</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-kidrove-orange/15 text-kidrove-orange p-1.5 rounded-full">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Completion certificate verified link</span>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-6">
            <motion.div
              className="bg-kidrove-bg border-4 border-gray-100 rounded-3xl p-8 shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                Quick Registration Form
              </h3>

              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl mb-6 font-sans text-sm">
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name field */}
                <div className="space-y-1">
                  <label className="block text-sm font-semibold text-gray-700 font-sans">
                    Parent/Child Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                      <User className="h-5 w-5" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      disabled={loading}
                      {...register('name', {
                        required: 'Full name is required',
                        minLength: { value: 3, message: 'Name must be at least 3 characters' },
                      })}
                      className={`block w-full pl-11 pr-4 py-3.5 bg-white border-2 rounded-2xl font-sans focus:outline-none transition-all ${
                        errors.name
                          ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-gray-100 focus:border-kidrove-orange focus:ring-1 focus:ring-kidrove-orange'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-xs text-red-500 font-sans pl-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email field */}
                <div className="space-y-1">
                  <label className="block text-sm font-semibold text-gray-700 font-sans">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                      <Mail className="h-5 w-5" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. rahul@example.com"
                      disabled={loading}
                      {...register('email', {
                        required: 'Email address is required',
                        pattern: {
                          value: /^\S+@\S+\.\S+$/,
                          message: 'Please enter a valid email address',
                        },
                      })}
                      className={`block w-full pl-11 pr-4 py-3.5 bg-white border-2 rounded-2xl font-sans focus:outline-none transition-all ${
                        errors.email
                          ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-gray-100 focus:border-kidrove-orange focus:ring-1 focus:ring-kidrove-orange'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-500 font-sans pl-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone field */}
                <div className="space-y-1">
                  <label className="block text-sm font-semibold text-gray-700 font-sans">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                      <Phone className="h-5 w-5" />
                    </span>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      disabled={loading}
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^\d+$/,
                          message: 'Phone number must contain digits only',
                        },
                        minLength: {
                          value: 10,
                          message: 'Phone number must be at least 10 digits',
                        },
                      })}
                      className={`block w-full pl-11 pr-4 py-3.5 bg-white border-2 rounded-2xl font-sans focus:outline-none transition-all ${
                        errors.phone
                          ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-gray-100 focus:border-kidrove-orange focus:ring-1 focus:ring-kidrove-orange'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-500 font-sans pl-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-kidrove-orange hover:bg-kidrove-purple text-white font-sans font-bold py-4 rounded-2xl shadow-lg hover:shadow-kidrove-orange/20 transition-all flex items-center justify-center space-x-2 text-lg disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <span>Reserve My Seat Now</span>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Confetti Success Modal */}
      <SuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        enquiryData={successData}
      />
    </section>
  );
};

export default RegistrationForm;
