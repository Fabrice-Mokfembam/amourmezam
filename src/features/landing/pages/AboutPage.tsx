import React from 'react';
import { Award, Users, Clock, Shield, MapPin, Phone, Mail } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const stats = [
    { number: '15+', label: 'Years of Experience', icon: <Clock className="w-8 h-8 text-blue-600" /> },
    { number: '50+', label: 'Daily Trips', icon: <MapPin className="w-8 h-8 text-green-600" /> },
    { number: '10,000+', label: 'Happy Customers', icon: <Users className="w-8 h-8 text-purple-600" /> },
    { number: '99%', label: 'On-Time Rate', icon: <Award className="w-8 h-8 text-yellow-600" /> }
  ];

  const values = [
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: 'Safety First',
      description: 'We prioritize the safety of our passengers above all else, with well-maintained vehicles and experienced drivers.'
    },
    {
      icon: <Clock className="w-12 h-12 text-green-600" />,
      title: 'Reliability',
      description: 'Count on us for punctual departures and arrivals, ensuring you reach your destination on time.'
    },
    {
      icon: <Users className="w-12 h-12 text-purple-600" />,
      title: 'Customer Service',
      description: 'Our friendly and professional staff is dedicated to providing exceptional service throughout your journey.'
    },
    {
      icon: <Award className="w-12 h-12 text-yellow-600" />,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service, from booking to arrival at your destination.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-yellow-400">Amour Mezam</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Your trusted travel partner across Cameroon, providing safe, reliable, 
            and comfortable transportation services for over 15 years.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Founded in 2009, Amour Mezam began with a simple mission: to provide safe, 
                reliable, and affordable transportation across Cameroon. What started as a 
                small family business has grown into one of the most trusted travel agencies 
                in the country.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Journey</h3>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Over the years, we have expanded our fleet from a single bus to a modern 
                    collection of 30-seater and 70-seater vehicles, all equipped with the latest 
                    safety features and comfort amenities.
                  </p>
                  <p>
                    Our commitment to excellence has earned us the trust of thousands of passengers 
                    who rely on us for their daily commutes, business trips, and family visits 
                    across Cameroon.
                  </p>
                  <p>
                    Today, we operate multiple routes connecting major cities and regions, 
                    making travel more accessible and convenient for everyone.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h4>
                  <p className="text-gray-600">
                    To provide safe, comfortable, and reliable transportation services that 
                    connect people and communities across Cameroon, while maintaining the 
                    highest standards of customer service and safety.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape the experience 
              we provide to our passengers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of professionals works tirelessly to ensure your 
              journey is safe, comfortable, and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">JD</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">John Doe</h3>
              <p className="text-blue-600 font-medium mb-2">CEO & Founder</p>
              <p className="text-gray-600 text-sm">
                With over 20 years in the transportation industry, John leads our 
                vision of safe and reliable travel across Cameroon.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">MS</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Marie Smith</h3>
              <p className="text-blue-600 font-medium mb-2">Operations Manager</p>
              <p className="text-gray-600 text-sm">
                Marie ensures smooth operations and maintains our high standards 
                of service across all routes and stations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">DJ</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">David Johnson</h3>
              <p className="text-blue-600 font-medium mb-2">Safety Director</p>
              <p className="text-gray-600 text-sm">
                David oversees our safety protocols and driver training programs, 
                ensuring every journey is as safe as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Travel with Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Amour Mezam for their 
            transportation needs across Cameroon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
              Book Your Journey
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold px-8 py-4 rounded-xl transition-all duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
