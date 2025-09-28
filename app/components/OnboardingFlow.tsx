'use client'

import { useState } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Building, 
  Upload, 
  Clock, 
  DollarSign, 
  Plus, 
  Minus,
  Calendar,
  CreditCard,
  FileText,
  Bell,
  Edit,
  MapPin
} from "lucide-react";
import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { motion } from "framer-motion";
import ConfettiAnimation from "./ConfettiAnimation";

interface OnboardingFlowProps {
  onNavigate: (page: string) => void;
}

interface BusinessInfo {
  name: string;
  industry: string;
  address: string;
  logo: string;
}

interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
}

interface NotificationSettings {
  emailConfirmations: boolean;
  smsReminders: boolean;
  dailySummary: boolean;
}

export default function OnboardingFlow({ onNavigate }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    name: '',
    industry: '',
    address: '',
    logo: ''
  });
  const [services, setServices] = useState<Service[]>([
    { id: '1', name: '', duration: '60', price: '' }
  ]);
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [stripeConnected, setStripeConnected] = useState(false);
  const [invoicingEnabled, setInvoicingEnabled] = useState(true);
  const [intakeFormUrl, setIntakeFormUrl] = useState('');
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailConfirmations: true,
    smsReminders: false,
    dailySummary: true
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const steps = [
    "Business Info", 
    "Services",
    "Calendar",
    "Payments",
    "Intake Forms",
    "Notifications",
    "Review"
  ];

  const addService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      name: '',
      duration: '60',
      price: ''
    };
    setServices([...services, newService]);
  };

  const removeService = (id: string) => {
    if (services.length > 1) {
      setServices(services.filter(service => service.id !== id));
    }
  };

  const updateService = (id: string, field: keyof Service, value: string) => {
    setServices(services.map(service => 
      service.id === id ? { ...service, [field]: value } : service
    ));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: // Business Info
        return businessInfo.name.trim() !== '' && businessInfo.industry !== '';
      case 1: // Services
        return services.some(service => service.name.trim() !== '' && service.price.trim() !== '');
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (canProceed() && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeSetup = () => {
    setIsCompleted(true);
    setTimeout(() => {
      onNavigate('admin');
    }, 3000);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 relative">
        <ConfettiAnimation />
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-md relative z-10"
        >
          <motion.div 
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <Check className="h-12 w-12 text-green-600" />
          </motion.div>
          <motion.h1 
            className="text-3xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            You&apos;re All Set!
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-600 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Your booking page is live and ready to accept appointments.
          </motion.p>
          <motion.div 
            className="text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Redirecting to your dashboard...
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Logo size="lg" className="cursor-pointer" />
            <Button variant="ghost" onClick={() => onNavigate('landing')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Setup Progress</h2>
            <span className="text-sm text-gray-600" aria-live="polite">
              Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
            </span>
          </div>
          <div className="space-y-4">
            {/* Progress circles and connecting lines */}
            <div className="relative" role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={steps.length}>
              {/* Connecting lines background */}
              <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200" style={{ marginLeft: '16px', marginRight: '16px' }} />
              
              {/* Progress line */}
              <div 
                className="absolute top-4 left-0 h-1 bg-primary transition-all duration-500" 
                style={{ 
                  marginLeft: '16px',
                  width: `calc(${(currentStep / (steps.length - 1)) * 100}% - 32px)`
                }} 
              />
              
              {/* Step circles */}
              <div className="relative flex justify-between">
                {steps.map((step, index) => (
                  <button
                    key={`step-circle-${index}`}
                    onClick={() => {
                      // Allow navigation to completed steps or current step
                      if (index <= currentStep) {
                        setCurrentStep(index);
                      }
                    }}
                    disabled={index > currentStep}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 relative z-10 ${
                      index < currentStep ? 'bg-primary text-white hover:bg-primary/90 cursor-pointer' :
                      index === currentStep ? 'bg-primary text-white ring-4 ring-blue-100' :
                      'bg-gray-200 text-gray-600 cursor-not-allowed'
                    } ${index <= currentStep ? 'hover:scale-105' : ''}`}
                    aria-label={`Step ${index + 1}: ${step} ${
                      index < currentStep ? '(completed - click to edit)' : 
                      index === currentStep ? '(current)' : '(pending)'
                    }`}
                    title={index < currentStep ? `Go back to ${step}` : step}
                  >
                    {index < currentStep ? <Check className="h-4 w-4" /> : index + 1}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Step labels */}
            <div className="relative">
              <div className="flex justify-between">
                {steps.map((step, index) => (
                  <div key={`step-label-${index}`} className="w-8 flex justify-center">
                    <span className={`text-xs transition-colors duration-300 whitespace-nowrap ${
                      index < currentStep ? 'text-primary cursor-pointer' :
                      index === currentStep ? 'text-gray-900 font-medium' :
                      'text-gray-500'
                    }`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {currentStep > 0 && (
              <p className="text-xs text-gray-500 text-center">
                💡 Click on completed steps to go back and edit
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Step 0: Business Info */}
        {currentStep === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Business Information</h1>
              <Card className="p-6">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="businessName">Business Name *</Label>
                    <Input
                      id="businessName"
                      placeholder="Enter your business name"
                      value={businessInfo.name}
                      onChange={(e) => setBusinessInfo({...businessInfo, name: e.target.value})}
                      className="mt-2"
                      required
                      aria-describedby="businessName-help"
                    />
                    <p id="businessName-help" className="text-xs text-gray-500 mt-1">
                      This will appear on your booking page and invoices
                    </p>
                    {businessInfo.name.trim() === '' && (
                      <p className="text-xs text-red-600 mt-1">Business name is required</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Select onValueChange={(value) => setBusinessInfo({...businessInfo, industry: value})}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurant">Restaurant</SelectItem>
                        <SelectItem value="cafe">Cafe & Coffee Shop</SelectItem>
                        <SelectItem value="fashion">Fashion & Retail</SelectItem>
                        <SelectItem value="adventure">Adventure & Tours</SelectItem>
                        <SelectItem value="beauty">Beauty & Spa</SelectItem>
                        <SelectItem value="fitness">Fitness & Wellness</SelectItem>
                        <SelectItem value="professional">Professional Services</SelectItem>
                        <SelectItem value="automotive">Automotive Services</SelectItem>
                        <SelectItem value="home-services">Home Services</SelectItem>
                        <SelectItem value="other">Other Small Business</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="address">Business Address</Label>
                    <div className="relative mt-2">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="address"
                        placeholder="Enter your business address"
                        value={businessInfo.address}
                        onChange={(e) => setBusinessInfo({...businessInfo, address: e.target.value})}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="logo">Business Logo</Label>
                    <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500">PNG, JPG up to 2MB</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      No logo? Try our new tool{" "}
                      <a 
                        href="https://logora.design/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 underline transition-colors"
                      >
                        Logora
                      </a>
                      {" "}to generate a logo
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Preview</h2>
              <Card className="p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Building className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {businessInfo.name || 'Your Business Name'}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {businessInfo.industry || 'Industry'}
                  </p>
                  {businessInfo.address && (
                    <p className="text-sm text-gray-500 flex items-center justify-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {businessInfo.address}
                    </p>
                  )}
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Step 1: Services */}
        {currentStep === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Services & Pricing</h1>
              <Card className="p-6">
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-medium">Service {index + 1}</span>
                        {services.length > 1 && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeService(service.id)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <Label>Service Name</Label>
                          <Input
                            placeholder="e.g. Consultation"
                            value={service.name}
                            onChange={(e) => updateService(service.id, 'name', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Duration (minutes)</Label>
                          <Input
                            type="number"
                            placeholder="60"
                            value={service.duration}
                            onChange={(e) => updateService(service.id, 'duration', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Price ($)</Label>
                          <Input
                            type="number"
                            placeholder="100"
                            value={service.price}
                            onChange={(e) => updateService(service.id, 'price', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <Button variant="outline" onClick={addService} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Another Service
                  </Button>
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Service Preview</h2>
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Available Services</h3>
                <div className="space-y-3">
                  {services.map((service, index) => (
                    <div key={service.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{service.name || `Service ${index + 1}`}</p>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-3 w-3 mr-1" />
                          {service.duration} min
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">${service.price || '0'}</p>
                        <Button size="sm" variant="outline">Book Now</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Step 2: Calendar */}
        {currentStep === 2 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Calendar & Availability</h1>
              <Card className="p-6 mb-6">
                <h3 className="font-semibold mb-4">Google Calendar Integration</h3>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center">
                    <Calendar className="h-8 w-8 text-blue-600 mr-3" />
                    <div>
                      <p className="font-medium">Google Calendar</p>
                      <p className="text-sm text-gray-600">Sync appointments automatically</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setCalendarConnected(!calendarConnected)}
                    variant={calendarConnected ? "default" : "outline"}
                    className="relative"
                  >
                    {calendarConnected ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Connected
                      </>
                    ) : (
                      "Connect with Google"
                    )}
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Weekly Schedule</h3>
                <div className="space-y-3">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                    <div key={day} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Switch defaultChecked={day !== 'Saturday' && day !== 'Sunday'} />
                        <span className="ml-3 font-medium">{day}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <span>9:00 AM</span>
                        <span>-</span>
                        <span>6:00 PM</span>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Calendar Preview</h2>
              <Card className="p-6">
                <div className="text-center mb-4">
                  <h3 className="font-semibold">December 2024</h3>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-sm">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                    <div key={`day-header-${index}`} className="font-medium p-2">{day}</div>
                  ))}
                  {Array.from({length: 31}, (_, i) => (
                    <div 
                      key={i + 1} 
                      className={`p-2 hover:bg-blue-50 cursor-pointer rounded ${
                        i + 1 === 15 ? 'bg-blue-100 text-blue-600' : ''
                      }`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800 font-medium">Available Time Slots</p>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM'].map((time) => (
                      <Button key={time} variant="outline" size="sm">{time}</Button>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Step 3: Payments */}
        {currentStep === 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Payment Processing</h1>
              <Card className="p-6 mb-6">
                <h3 className="font-semibold mb-4">Stripe Integration</h3>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center">
                    <CreditCard className="h-8 w-8 text-purple-600 mr-3" />
                    <div>
                      <p className="font-medium">Stripe</p>
                      <p className="text-sm text-gray-600">Secure payment processing</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setStripeConnected(!stripeConnected)}
                    variant={stripeConnected ? "default" : "outline"}
                    className="relative"
                  >
                    {stripeConnected ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Connected
                      </>
                    ) : (
                      "Connect with Stripe"
                    )}
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Invoice Settings</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Enable Automatic Invoicing</p>
                    <p className="text-sm text-gray-600">Send invoices after appointments</p>
                  </div>
                  <Switch 
                    checked={invoicingEnabled}
                    onCheckedChange={setInvoicingEnabled}
                  />
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Invoice Preview</h2>
              <Card className="p-6">
                <div className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold">{businessInfo.name || 'Your Business'}</h3>
                      <p className="text-sm text-gray-600">Invoice #INV-001</p>
                    </div>
                    <span className="text-sm text-gray-500">Dec 30, 2024</span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <div className="flex justify-between">
                      <span>Initial Consultation</span>
                      <span>$150.00</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>$150.00</span>
                  </div>
                  
                  <Button className="w-full mt-4" disabled>
                    Pay with Stripe
                  </Button>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Step 4: Intake Forms */}
        {currentStep === 4 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Client Intake Forms</h1>
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Google Form Integration</h3>
                <p className="text-gray-600 mb-4">
                  Connect a Google Form to collect client information before appointments.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="formUrl">Google Form URL</Label>
                    <Input
                      id="formUrl"
                      placeholder="https://forms.google.com/..."
                      value={intakeFormUrl}
                      onChange={(e) => setIntakeFormUrl(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start">
                      <FileText className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                      <div>
                        <p className="text-blue-800 font-medium">Form Collection</p>
                        <p className="text-blue-600 text-sm">
                          Clients will complete this form after booking to provide additional details.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Form Preview</h2>
              <Card className="p-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-4">Client Intake Form</h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Full Name *</Label>
                      <Input placeholder="John Doe" disabled className="mt-1" />
                    </div>
                    <div>
                      <Label>Email Address *</Label>
                      <Input placeholder="john@example.com" disabled className="mt-1" />
                    </div>
                    <div>
                      <Label>What brings you here today?</Label>
                      <Textarea 
                        placeholder="Please describe your needs..."
                        disabled 
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Any specific requirements?</Label>
                      <Input placeholder="Special accommodations..." disabled className="mt-1" />
                    </div>
                    <Button disabled className="w-full">Submit Form</Button>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Step 5: Notifications */}
        {currentStep === 5 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Notification Settings</h1>
              <Card className="p-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email Confirmations</p>
                      <p className="text-sm text-gray-600">Send booking confirmations to clients</p>
                    </div>
                    <Switch 
                      checked={notifications.emailConfirmations}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, emailConfirmations: checked})
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">SMS Reminders</p>
                      <p className="text-sm text-gray-600">Send appointment reminders via text</p>
                    </div>
                    <Switch 
                      checked={notifications.smsReminders}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, smsReminders: checked})
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Daily Summary</p>
                      <p className="text-sm text-gray-600">Get daily reports of bookings and revenue</p>
                    </div>
                    <Switch 
                      checked={notifications.dailySummary}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, dailySummary: checked})
                      }
                    />
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Sample Notifications</h2>
              <div className="space-y-4">
                {notifications.emailConfirmations && (
                  <Card key="email-notification" className="p-4">
                    <div className="flex items-center mb-2">
                      <Bell className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="font-medium text-sm">Email Confirmation</span>
                    </div>
                    <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
                      &quot;Your appointment with {businessInfo.name || 'Business'} is confirmed for Dec 30, 2024 at 10:00 AM.&quot;
                    </div>
                  </Card>
                )}
                
                {notifications.smsReminders && (
                  <Card key="sms-notification" className="p-4">
                    <div className="flex items-center mb-2">
                      <Bell className="h-4 w-4 text-green-600 mr-2" />
                      <span className="font-medium text-sm">SMS Reminder</span>
                    </div>
                    <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
                      &quot;Reminder: You have an appointment tomorrow at 10:00 AM with {businessInfo.name || 'Business'}.&quot;
                    </div>
                  </Card>
                )}
                
                {notifications.dailySummary && (
                  <Card className="p-4">
                    <div className="flex items-center mb-2">
                      <Bell className="h-4 w-4 text-purple-600 mr-2" />
                      <span className="font-medium text-sm">Daily Summary</span>
                    </div>
                    <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
                      &quot;Today: 3 appointments, $450 revenue. Tomorrow: 2 bookings scheduled.&quot;
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 6: Review */}
        {currentStep === 6 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Review & Finish</h1>
            <p className="text-center text-gray-600 mb-8">
              Review your setup and make any final changes before going live.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Business Information</h3>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentStep(0)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Name:</span> {businessInfo.name || 'Not set'}</p>
                  <p><span className="font-medium">Industry:</span> {businessInfo.industry || 'Not set'}</p>
                  <p><span className="font-medium">Address:</span> {businessInfo.address || 'Not set'}</p>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Services</h3>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  {services.map((service, index) => (
                    <p key={service.id}>
                      {service.name || `Service ${index + 1}`} - {service.duration}min - ${service.price || '0'}
                    </p>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Integrations</h3>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Google Calendar:</span> {calendarConnected ? '✓ Connected' : '✗ Not connected'}</p>
                  <p><span className="font-medium">Stripe:</span> {stripeConnected ? '✓ Connected' : '✗ Not connected'}</p>
                  <p><span className="font-medium">Invoicing:</span> {invoicingEnabled ? '✓ Enabled' : '✗ Disabled'}</p>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Notifications</h3>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentStep(5)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Email:</span> {notifications.emailConfirmations ? '✓ Enabled' : '✗ Disabled'}</p>
                  <p><span className="font-medium">SMS:</span> {notifications.smsReminders ? '✓ Enabled' : '✗ Disabled'}</p>
                  <p><span className="font-medium">Daily Summary:</span> {notifications.dailySummary ? '✓ Enabled' : '✗ Disabled'}</p>
                </div>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Button size="lg" onClick={completeSetup}>
                Complete Setup
                <Check className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        {currentStep < steps.length - 1 && (
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
            {currentStep > 0 ? (
              <Button variant="outline" onClick={prevStep} className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            ) : (
              <div></div>
            )}
            <div className="text-sm text-gray-500">
              {currentStep + 1} of {steps.length}
            </div>
            <Button 
              onClick={nextStep} 
              className="flex items-center" 
              disabled={!canProceed()}
              title={!canProceed() ? 'Please complete all required fields' : ''}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
        
        {/* Validation message for required fields */}
        {currentStep < steps.length - 1 && !canProceed() && (
          <div className="text-center mt-4">
            <p className="text-sm text-red-600">
              {currentStep === 0 && 'Please enter your business name and select an industry to continue'}
              {currentStep === 1 && 'Please add at least one service with a name and price to continue'}
            </p>
          </div>
        )}
        
        {/* Skip option for optional steps */}
        {(currentStep === 2 || currentStep === 3 || currentStep === 4 || currentStep === 5) && (
          <div className="text-center mt-4">
            <Button variant="ghost" onClick={nextStep} className="text-gray-500 hover:text-gray-700">
              Skip for now
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}