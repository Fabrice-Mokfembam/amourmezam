import React, { useState } from 'react';
import { MapPin, Calendar, Users, CreditCard, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../../../components/Button';

export const BookingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    route: '',
    date: '',
    time: '',
    busType: '',
    seat: '',
    passengerDetails: {
      fullName: '',
      email: '',
      phone: '',
      idCard: ''
    },
    paymentMethod: ''
  });

  const routes = [
    { id: 'limbe-bamenda', from: 'Limbe', to: 'Bamenda', duration: '4-5 hours', price: '8,000 FCFA' },
    { id: 'southwest-centre', from: 'Southwest', to: 'Centre', duration: '3-4 hours', price: '6,500 FCFA' },
    { id: 'northwest-centre', from: 'Northwest', to: 'Centre', duration: '5-6 hours', price: '9,000 FCFA' }
  ];

  const busTypes = [
    { id: '30-seater', name: '30-Seater Bus', price: 'Standard', features: ['Air Conditioning', 'WiFi', 'Comfortable Seats'] },
    { id: '70-seater', name: '70-Seater Bus', price: 'Economy', features: ['Air Conditioning', 'Spacious', 'Value for Money'] }
  ];

  const timeSlots = [
    '06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'
  ];

  const steps = [
    { number: 1, title: 'Route & Date', icon: <MapPin className="w-5 h-5" /> },
    { number: 2, title: 'Bus & Seat', icon: <Users className="w-5 h-5" /> },
    { number: 3, title: 'Passenger Details', icon: <Calendar className="w-5 h-5" /> },
    { number: 4, title: 'Payment', icon: <CreditCard className="w-5 h-5" /> }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Route & Date</h3>
            
            {/* Route Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Route</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {routes.map((route) => (
                  <div
                    key={route.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                      bookingData.route === route.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setBookingData(prev => ({ ...prev, route: route.id }))}
                  >
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900">{route.from} → {route.to}</h4>
                      <p className="text-sm text-gray-600">{route.duration}</p>
                      <p className="text-lg font-bold text-blue-600">{route.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Date</label>
              <input
                type="date"
                value={bookingData.date}
                onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Time Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Time</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={`p-3 border rounded-lg transition-all duration-200 ${
                      bookingData.time === time
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setBookingData(prev => ({ ...prev, time }))}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose Bus Type & Seat</h3>
            
            {/* Bus Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Bus Type</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {busTypes.map((bus) => (
                  <div
                    key={bus.id}
                    className={`p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                      bookingData.busType === bus.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setBookingData(prev => ({ ...prev, busType: bus.id }))}
                  >
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{bus.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{bus.price}</p>
                    <ul className="space-y-1">
                      {bus.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-600">• {feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Seat Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Your Seat</label>
              <div className="bg-gray-100 p-6 rounded-lg">
                <div className="text-center text-gray-600 mb-4">
                  Seat selection will be available after choosing bus type
                </div>
                <div className="grid grid-cols-10 gap-2 max-w-md mx-auto">
                  {Array.from({ length: 30 }, (_, i) => (
                    <button
                      key={i}
                      className={`w-8 h-8 rounded border text-sm ${
                        Math.random() > 0.7
                          ? 'bg-gray-300 cursor-not-allowed'
                          : 'bg-white hover:bg-blue-100 border-gray-300'
                      }`}
                      disabled={Math.random() > 0.7}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <div className="flex justify-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-white border border-gray-300 rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <span>Occupied</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Passenger Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={bookingData.passengerDetails.fullName}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    passengerDetails: { ...prev.passengerDetails, fullName: e.target.value }
                  }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={bookingData.passengerDetails.email}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    passengerDetails: { ...prev.passengerDetails, email: e.target.value }
                  }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={bookingData.passengerDetails.phone}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    passengerDetails: { ...prev.passengerDetails, phone: e.target.value }
                  }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="+237 6XX XXX XXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ID Card Number</label>
                <input
                  type="text"
                  value={bookingData.passengerDetails.idCard}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    passengerDetails: { ...prev.passengerDetails, idCard: e.target.value }
                  }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your ID card number"
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h3>
            
            <div className="space-y-4">
              <div className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="mobile-money" className="text-blue-600" />
                  <div className="w-12 h-8 bg-green-100 rounded flex items-center justify-center">
                    <span className="text-green-600 font-bold">MM</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Mobile Money</h4>
                    <p className="text-sm text-gray-600">Pay with MTN, Orange, or Express Union</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="card" className="text-blue-600" />
                  <div className="w-12 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Credit/Debit Card</h4>
                    <p className="text-sm text-gray-600">Visa, Mastercard, or American Express</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="station" className="text-blue-600" />
                  <div className="w-12 h-8 bg-yellow-100 rounded flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Pay at Station</h4>
                    <p className="text-sm text-gray-600">Pay when you arrive at the station</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-4">Booking Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Route:</span>
                  <span className="font-medium">Limbe → Bamenda</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Time:</span>
                  <span className="font-medium">Dec 25, 2024 - 08:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Bus Type:</span>
                  <span className="font-medium">30-Seater Bus</span>
                </div>
                <div className="flex justify-between">
                  <span>Seat:</span>
                  <span className="font-medium">A12</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total:</span>
                  <span className="text-blue-600">8,000 FCFA</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Book Your Journey
          </h1>
          <p className="text-gray-600">
            Secure your seat with our easy booking process
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {currentStep > step.number ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    step.number
                  )}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {renderStepContent()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3"
              >
                Confirm Booking
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
