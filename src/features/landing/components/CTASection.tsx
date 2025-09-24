import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../../../components/Button';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA */}
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Book Your Next Trip
            <span className="block text-yellow-400">With Us Today</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Experience the most reliable and comfortable travel across Cameroon. 
            Join thousands of satisfied customers who trust Amour Mezam for their journey.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              size="lg" 
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-10 py-5 text-xl rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Book a Seat Now
              <ArrowRight className="w-6 h-6 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold px-10 py-5 text-xl rounded-2xl backdrop-blur-sm transition-all duration-300"
            >
              View All Routes
            </Button>
          </div>

          {/* Contact Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-8">Get in Touch</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Phone */}
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Call Us</h4>
                <p className="text-blue-100">+237 6XX XXX XXX</p>
                <p className="text-blue-100">+237 6XX XXX XXX</p>
              </div>

              {/* Email */}
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Email Us</h4>
                <p className="text-blue-100">info@amourmezam.com</p>
                <p className="text-blue-100">support@amourmezam.com</p>
              </div>

              {/* Location */}
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Visit Us</h4>
                <p className="text-blue-100">Multiple Stations</p>
                <p className="text-blue-100">Across Cameroon</p>
              </div>

              {/* Hours */}
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Operating Hours</h4>
                <p className="text-blue-100">5:00 AM - 9:00 PM</p>
                <p className="text-blue-100">Daily</p>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-12 text-center">
            <p className="text-blue-200 text-lg">
              Ready to start your journey? Book now and experience the difference!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
