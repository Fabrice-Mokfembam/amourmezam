import React from 'react';
import { Clock, Shield, Users, Award, CheckCircle, Star } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "Fast & Reliable",
      description: "Punctual departures and arrivals with real-time tracking"
    },
    {
      icon: <Shield className="w-8 h-8 text-green-600" />,
      title: "Safe Travel",
      description: "Well-maintained vehicles and experienced drivers"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Skilled Drivers",
      description: "Professional drivers with years of experience"
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-600" />,
      title: "Professional Service",
      description: "Customer-focused approach with 24/7 support"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose <span className="text-blue-600">Amour Mezam</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing the best travel experience across Cameroon 
            with our modern fleet, professional service, and customer satisfaction guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-blue-50 hover:from-blue-50 hover:to-indigo-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional benefits */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-8 text-center">
              Your Journey, Our Priority
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Comfort Guaranteed</h4>
                  <p className="text-blue-100">Spacious seats with air conditioning</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Free WiFi</h4>
                  <p className="text-blue-100">Stay connected throughout your journey</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Flexible Booking</h4>
                  <p className="text-blue-100">Easy cancellation and rescheduling</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
