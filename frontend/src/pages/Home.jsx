import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Details from '../components/Details';
import Outcomes from '../components/Outcomes';
import WhyChoose from '../components/WhyChoose';
import FAQ from '../components/FAQ';
import RegistrationForm from '../components/RegistrationForm';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-kidrove-bg selection:bg-kidrove-orange/35 selection:text-gray-900">
      {/* Sticky Header */}
      <Navbar />

      {/* Hero Presentation */}
      <Hero />

      {/* Quick Details Parameter Cards */}
      <Details />

      {/* Learning Outcomes Grid */}
      <Outcomes />

      {/* Why Choose Us Perks */}
      <WhyChoose />

      {/* Accordion FAQ Area */}
      <FAQ />

      {/* Registration Form & Success Modal */}
      <RegistrationForm />

      {/* Contact and Legal Details */}
      <Footer />
    </div>
  );
};

export default Home;
