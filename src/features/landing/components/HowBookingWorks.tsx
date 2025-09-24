import React from 'react';
import { MapPin, Calendar, Users, CreditCard, CheckCircle, ArrowRight } from 'lucide-react';

export const HowBookingWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: <MapPin className="w-8 h-8 text-blue-600" />,
      title: "Choose Route & Date",
      description: "Select your departure and destination cities, then pick your preferred travel date and time.",
      details: ["Browse available routes", "Select departure time", "Choose return date (optional)"]
    },
    {
      number: "02",
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Pick Your Seat",
      description: "Choose between our 30-seater or 70-seater buses and select your preferred seat.",
      details: ["View seat map", "Choose bus type", "Select specific seat"]
    },
    {
      number: "03",
      icon: <Calendar className="w-8 h-8 text-purple-600" />,
      title: "Fill in Details",
      description: "Enter your personal information or login for faster booking with saved details.",
      details: ["Personal information", "Contact details", "ID verification"]
    },
    {
      number: "04",
      icon: <CreditCard className="w-8 h-8 text-yellow-600" />,
      title: "Confirm & Pay",
      description: "Review your booking details and complete payment to confirm your reservation.",
      details: ["Review booking", "Choose payment method", "Get confirmation"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How <span className="text-blue-600">Booking Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Booking your journey with Amour Mezam is simple and straightforward. 
            Follow these easy steps to secure your seat.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step card */}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Details */}
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow connector (except for last step) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Benefits section */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Why Book Online?
              </h3>
              <p className="text-xl text-gray-600">
                Experience the convenience of online booking with these exclusive benefits
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Instant Confirmation</h4>
                <p className="text-gray-600">Get immediate booking confirmation via email and SMS</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Easy Rescheduling</h4>
                <p className="text-gray-600">Change your travel plans easily with our flexible policies</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Secure Payment</h4>
                <p className="text-gray-600">Safe and secure payment processing with multiple options</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
