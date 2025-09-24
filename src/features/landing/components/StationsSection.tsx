import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

export const StationsSection: React.FC = () => {
  const stations = [
    {
      region: "Southwest",
      stations: [
        {
          name: "Mile 4 Park",
          address: "Mile 4, Limbe, Southwest Region",
          phone: "+237 6XX XXX XXX",
          hours: "5:00 AM - 8:00 PM",
          coordinates: "4.0242° N, 9.2068° E"
        }
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      region: "Northwest",
      stations: [
        {
          name: "Mile 4 Nkwen",
          address: "Mile 4, Nkwen, Bamenda, Northwest Region",
          phone: "+237 6XX XXX XXX",
          hours: "5:00 AM - 8:00 PM",
          coordinates: "5.9597° N, 10.1593° E"
        },
        {
          name: "Mile 2 Nkwen",
          address: "Mile 2, Nkwen, Bamenda, Northwest Region",
          phone: "+237 6XX XXX XXX",
          hours: "5:00 AM - 8:00 PM",
          coordinates: "5.9597° N, 10.1593° E"
        }
      ],
      color: "from-purple-500 to-pink-600"
    },
    {
      region: "Centre",
      stations: [
        {
          name: "Bastos Station",
          address: "Bastos, Yaoundé, Centre Region",
          phone: "+237 6XX XXX XXX",
          hours: "5:00 AM - 9:00 PM",
          coordinates: "3.8480° N, 11.5021° E"
        },
        {
          name: "Nkoabang Station",
          address: "Nkoabang, Yaoundé, Centre Region",
          phone: "+237 6XX XXX XXX",
          hours: "5:00 AM - 9:00 PM",
          coordinates: "3.8480° N, 11.5021° E"
        }
      ],
      color: "from-blue-500 to-cyan-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-blue-600">Stations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conveniently located stations across Cameroon with modern facilities 
            and easy access to major transportation hubs.
          </p>
        </div>

        <div className="space-y-12">
          {stations.map((region, regionIndex) => (
            <div key={regionIndex} className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-4 h-4 bg-gradient-to-r ${region.color} rounded-full`}></div>
                <h3 className="text-2xl font-bold text-gray-900">{region.region} Region</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {region.stations.map((station, stationIndex) => (
                  <div 
                    key={stationIndex}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-2">
                          {station.name}
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {station.address}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Phone className="w-4 h-4 text-green-600" />
                        <span>{station.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span>{station.hours}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                        <span>{station.coordinates}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-sm">
                        View on Google Maps
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Need Help Finding a Station?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our customer service team is available 24/7 to help you locate the nearest station 
            and provide directions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors">
              Call Customer Service
            </button>
            <button className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
              WhatsApp Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
