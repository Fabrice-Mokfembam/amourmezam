import React from 'react';
import { MapPin, Clock, Bus, ArrowRight } from 'lucide-react';
import { Button } from '../../../components/Button';

export const PopularRoutes: React.FC = () => {
  const routes = [
    {
      from: "Limbe",
      to: "Bamenda",
      duration: "4-5 hours",
      price: "8,000 FCFA",
      description: "Scenic coastal to highland journey",
      features: ["Air Conditioning", "WiFi", "Refreshments"],
      color: "from-green-500 to-emerald-600"
    },
    {
      from: "Southwest",
      to: "Centre",
      duration: "3-4 hours",
      price: "6,500 FCFA",
      description: "Direct connection to the capital",
      features: ["Express Service", "Comfort Seats", "On-time"],
      color: "from-blue-500 to-cyan-600"
    },
    {
      from: "Northwest",
      to: "Centre",
      duration: "5-6 hours",
      price: "9,000 FCFA",
      description: "Mountain route with beautiful views",
      features: ["Premium Service", "Meals", "Entertainment"],
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Popular <span className="text-blue-600">Routes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most popular travel routes across Cameroon with 
            comfortable buses and professional service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {routes.map((route, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Route header with gradient */}
              <div className={`h-2 bg-gradient-to-r ${route.color}`}></div>
              
              <div className="p-8">
                {/* Route info */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {route.from} → {route.to}
                      </h3>
                      <p className="text-gray-600">{route.description}</p>
                    </div>
                  </div>
                </div>

                {/* Duration and price */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-5 h-5" />
                    <span>{route.duration}</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {route.price}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Included Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {route.features.map((feature, featureIndex) => (
                      <span 
                        key={featureIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 group-hover:shadow-lg"
                >
                  Book This Route
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View all routes CTA */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300"
          >
            View All Routes
          </Button>
        </div>
      </div>
    </section>
  );
};
