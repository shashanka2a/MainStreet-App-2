'use client'

import { useState } from "react";
import { Calendar, Clock, CheckCircle, ArrowLeft } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface BookingFlowProps {
  onNavigate: (page: string) => void;
}

export default function BookingFlow({ onNavigate }: BookingFlowProps) {
  const [step, setStep] = useState<'booking' | 'confirmation'>('booking');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const services = [
    { id: '1', name: 'Initial Consultation', price: '$150', duration: '60 min', description: 'Comprehensive business assessment and planning session' },
    { id: '2', name: 'Follow-up Meeting', price: '$100', duration: '45 min', description: 'Progress review and strategy adjustment' },
    { id: '3', name: 'Workshop Session', price: '$200', duration: '90 min', description: 'Intensive skill-building workshop for your team' }
  ];

  const availableTimes = ['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM', '5:00 PM'];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!contactInfo.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!contactInfo.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(contactInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBooking = () => {
    if (!selectedService || !selectedDate || !selectedTime) {
      alert('Please select a service, date, and time');
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    setStep('confirmation');
  };

  const selectedServiceDetails = services.find(s => s.id === selectedService);

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <Logo size="lg" className="cursor-pointer" onClick={() => onNavigate('landing')} />
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('landing')}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </header>

        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
              <p className="text-lg text-gray-600">We&apos;ve sent you a confirmation email with all the details.</p>
            </div>

            <Card className="p-6">
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg mb-2">Appointment Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service:</span>
                      <span className="font-medium">{selectedServiceDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{selectedServiceDetails?.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-medium">{selectedServiceDetails?.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                  </div>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{contactInfo.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium">{contactInfo.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{contactInfo.phone || 'Not provided'}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button className="w-full" onClick={() => onNavigate('landing')}>
                    Back to Home
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => onNavigate('booking')}>
                    Book Another Service
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Logo size="lg" className="cursor-pointer" onClick={() => onNavigate('landing')} />
            <Button 
              variant="ghost" 
              onClick={() => onNavigate('landing')}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Your Appointment</h1>
            <p className="text-lg text-gray-600">Select a service and choose your preferred time</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Service Selection */}
            <div>
              <h2 className="text-xl font-semibold mb-6">Choose a Service</h2>
              <div className="space-y-4">
                {services.map((service) => (
                  <Card 
                    key={service.id} 
                    className={`p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedService === service.id ? 'ring-2 ring-primary bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{service.name}</h3>
                      <span className="font-bold text-primary">{service.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{service.description}</p>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {service.duration}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Booking Details */}
            <div>
              <h2 className="text-xl font-semibold mb-6">Booking Details</h2>
              
              {/* Date Selection */}
              <Card className="p-4 mb-4">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Select Date
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {['Today', 'Tomorrow', 'Dec 15', 'Dec 16', 'Dec 17', 'Dec 18'].map((date) => (
                    <Button
                      key={date}
                      variant={selectedDate === date ? "default" : "outline"}
                      className="text-sm"
                      onClick={() => setSelectedDate(date)}
                    >
                      {date}
                    </Button>
                  ))}
                </div>
              </Card>

              {/* Time Selection */}
              <Card className="p-4 mb-6">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Select Time
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {availableTimes.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? "default" : "outline"}
                      className="text-sm"
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </Card>

              {/* Contact Information */}
              <Card className="p-4">
                <h3 className="font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input 
                      id="name" 
                      placeholder="Enter your full name" 
                      className="mt-1"
                      value={contactInfo.name}
                      onChange={(e) => {
                        setContactInfo({...contactInfo, name: e.target.value});
                        if (errors.name) setErrors({...errors, name: ''});
                      }}
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="Enter your email address" 
                      className="mt-1"
                      value={contactInfo.email}
                      onChange={(e) => {
                        setContactInfo({...contactInfo, email: e.target.value});
                        if (errors.email) setErrors({...errors, email: ''});
                      }}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="Enter your phone number" 
                      className="mt-1"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                    />
                  </div>

                  <Button 
                    className="w-full mt-6" 
                    onClick={handleBooking}
                    disabled={!selectedService || !selectedDate || !selectedTime}
                  >
                    Confirm Booking
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}