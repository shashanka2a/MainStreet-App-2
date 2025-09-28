'use client'

import { useState } from "react";
import { Calendar, CreditCard, Clock, ArrowRight, ChevronRight, Users, TrendingUp, FileText, Menu, X, Monitor, Server, Database, Zap, Shield, Globe, Code, Layers, Instagram, Twitter } from "lucide-react";
import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Logo size="lg" className="cursor-pointer" />
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#workflow" className="text-gray-600 hover:text-gray-900 transition-colors">How it Works</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" onClick={() => onNavigate('admin')} className="hidden sm:inline-flex">
                View Dashboard Demo
              </Button>
              <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
              <Button onClick={() => onNavigate('onboarding')} className="hidden sm:inline-flex">
                Start Free
              </Button>
              
              {/* Mobile menu button */}
              <Button
                variant="ghost"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-white">
              <div className="px-4 py-2 space-y-2">
                <a 
                  href="#features" 
                  className="block py-2 text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Features
                </a>
                <a 
                  href="#workflow" 
                  className="block py-2 text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How it Works
                </a>
                <a 
                  href="#pricing" 
                  className="block py-2 text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <div className="pt-2 space-y-2">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start" 
                    onClick={() => {
                      onNavigate('admin');
                      setMobileMenuOpen(false);
                    }}
                  >
                    View Dashboard Demo
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Sign In
                  </Button>
                  <Button 
                    className="w-full" 
                    onClick={() => {
                      onNavigate('onboarding');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Start Free
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            All-in-One Booking, Payments & Client Management
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Empower your business with an automated, Google-powered workflow that handles everything from bookings to payments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5" 
              onClick={() => onNavigate('onboarding')}
            >
              Start Free Setup
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-3 hover:bg-gray-50 transition-colors" 
              onClick={() => onNavigate('booking')}
            >
              View Booking Demo
            </Button>
          </div>
          
          {/* Mobile only CTA for logged out users */}
          <div className="sm:hidden mt-4">
            <p className="text-sm text-gray-500">
              Already have an account? 
              <button className="text-primary hover:underline ml-1">Sign In</button>
            </p>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to run your business</h2>
            <p className="text-lg text-gray-600">Streamline operations with powerful tools designed for local businesses</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Fast Booking Pages</h3>
              <p className="text-gray-600">Create beautiful booking pages in minutes. Clients can schedule appointments 24/7 with real-time availability.</p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Google Calendar Sync</h3>
              <p className="text-gray-600">Seamlessly integrate with your existing Google Calendar. Never double-book again with automatic sync.</p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <CreditCard className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Stripe Invoicing</h3>
              <p className="text-gray-600">Generate and send professional invoices automatically. Accept payments online with secure Stripe integration.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built on Reliable Architecture</h2>
            <p className="text-lg text-gray-600">Modern, scalable technology stack designed for performance and security</p>
          </div>
          
          {/* Tab-based Architecture Explorer */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <Tabs defaultValue="frontend" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-12 bg-gray-100 p-1 rounded-xl h-16">
                <TabsTrigger 
                  value="frontend" 
                  className="flex items-center justify-center gap-2 px-6 py-6 h-14 rounded-lg data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=inactive]:text-gray-600 hover:bg-gray-200 data-[state=active]:hover:bg-blue-600 transition-all"
                >
                  <Monitor className="h-4 w-4" />
                  Frontend Layer
                </TabsTrigger>
                <TabsTrigger 
                  value="backend" 
                  className="flex items-center justify-center gap-2 px-6 py-6 h-14 rounded-lg data-[state=active]:bg-green-500 data-[state=active]:text-white data-[state=inactive]:text-gray-600 hover:bg-gray-200 data-[state=active]:hover:bg-green-600 transition-all"
                >
                  <Server className="h-4 w-4" />
                  Backend Layer
                </TabsTrigger>
                <TabsTrigger 
                  value="data" 
                  className="flex items-center justify-center gap-2 px-6 py-6 h-14 rounded-lg data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=inactive]:text-gray-600 hover:bg-gray-200 data-[state=active]:hover:bg-purple-600 transition-all"
                >
                  <Database className="h-4 w-4" />
                  Data Layer
                </TabsTrigger>
              </TabsList>

              <TabsContent value="frontend" className="space-y-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center px-6 py-3 bg-blue-100 text-blue-700 rounded-full mb-4">
                    <Monitor className="h-5 w-5 mr-2" />
                    <span className="font-semibold">Frontend Layer</span>
                  </div>
                  <p className="text-gray-600">User interface and client-side functionality</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      title: "React Application", 
                      desc: "Modern, component-based UI framework",
                      icon: Globe,
                      tech: "React 18 + TypeScript",
                      features: ["Component Architecture", "Type Safety", "Hot Reloading", "Dev Tools"]
                    },
                    { 
                      title: "Next.js Framework", 
                      desc: "Full-stack React framework with optimization",
                      icon: Code,
                      tech: "Next.js 14 + App Router",
                      features: ["SSR/SSG", "Route Optimization", "Image Optimization", "Built-in Analytics"]
                    },
                    { 
                      title: "Tailwind CSS", 
                      desc: "Utility-first CSS framework for rapid styling",
                      icon: Zap,
                      tech: "Tailwind CSS v4",
                      features: ["Design System", "Responsive Design", "Dark Mode", "Custom Components"]
                    }
                  ].map((item, index) => (
                    <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border-l-4 border-l-blue-500">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                      <div className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium mb-4">
                        {item.tech}
                      </div>
                      <div className="space-y-2">
                        {item.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-xs text-gray-500">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="backend" className="space-y-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-700 rounded-full mb-4">
                    <Server className="h-5 w-5 mr-2" />
                    <span className="font-semibold">Backend Layer</span>
                  </div>
                  <p className="text-gray-600">Server-side logic and API infrastructure</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      title: "API Routes & Security", 
                      desc: "Secure RESTful APIs with authentication",
                      icon: Shield,
                      tech: "Next.js API + Auth.js",
                      features: ["JWT Authentication", "Rate Limiting", "CORS Protection", "Input Validation"]
                    },
                    { 
                      title: "Business Logic Engine", 
                      desc: "Core application logic and workflows",
                      icon: Layers,
                      tech: "Node.js + TypeScript",
                      features: ["Booking Engine", "Payment Logic", "Automated Workflows", "Real-time Updates"]
                    },
                    { 
                      title: "Communication Layer", 
                      desc: "Notifications and external integrations",
                      icon: Zap,
                      tech: "WebSockets + APIs",
                      features: ["Email/SMS Alerts", "Calendar Sync", "Webhook Support", "Error Handling"]
                    }
                  ].map((item, index) => (
                    <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border-l-4 border-l-green-500">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                      <div className="inline-flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium mb-4">
                        {item.tech}
                      </div>
                      <div className="space-y-2">
                        {item.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-xs text-gray-500">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="data" className="space-y-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center px-6 py-3 bg-purple-100 text-purple-700 rounded-full mb-4">
                    <Database className="h-5 w-5 mr-2" />
                    <span className="font-semibold">Data & Integration Layer</span>
                  </div>
                  <p className="text-gray-600">Data storage and external service integrations</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      title: "PostgreSQL Database", 
                      desc: "Primary data storage with ACID compliance",
                      icon: Database,
                      tech: "Prisma ORM + PostgreSQL",
                      features: ["99.9% Uptime", "Automated Backups", "Data Encryption", "Connection Pooling"]
                    },
                    { 
                      title: "Google Calendar API", 
                      desc: "Real-time calendar synchronization",
                      icon: Calendar,
                      tech: "Google Calendar API v3",
                      features: ["Two-way Sync", "Conflict Resolution", "Time Zone Support", "Event Webhooks"]
                    },
                    { 
                      title: "Stripe Payments", 
                      desc: "Secure payment processing and billing",
                      icon: CreditCard,
                      tech: "Stripe Connect + Webhooks",
                      features: ["PCI Compliance", "Auto Invoicing", "Subscription Billing", "Fraud Protection"]
                    }
                  ].map((item, index) => (
                    <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border-l-4 border-l-purple-500">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                      <div className="inline-flex items-center px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium mb-4">
                        {item.tech}
                      </div>
                      <div className="space-y-2">
                        {item.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-xs text-gray-500">
                            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Everything you need to know about MainStreet</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b border-gray-100">
                <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-lg font-semibold text-gray-900">How does MainStreet automate my booking process?</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600">
                  MainStreet provides a seamless 5-step automated workflow: (1) Client books online through your custom booking page, (2) Appointment automatically syncs to your Google Calendar, (3) Client receives and fills out digital intake forms, (4) All information is securely stored in your database, and (5) Invoices are automatically generated and payment is processed. This eliminates manual data entry and reduces no-shows by 40%.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-b border-gray-100">
                <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-lg font-semibold text-gray-900">What types of businesses can use MainStreet?</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600">
                  MainStreet is perfect for service-based local businesses including salons, spas, fitness studios, consultants, therapists, tutors, home services, and any business that takes appointments. Our flexible system adapts to your specific industry needs with customizable booking forms, service categories, and pricing structures.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-b border-gray-100">
                <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-lg font-semibold text-gray-900">How secure is my client data and payment information?</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600">
                  Security is our top priority. We use enterprise-grade encryption, PCI-compliant payment processing through Stripe, automated daily backups, and strict access controls. Your data is stored in secure, GDPR-compliant servers with 99.9% uptime guarantee. We never store sensitive payment information on our servers.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border-b border-gray-100">
                <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-lg font-semibold text-gray-900">Can I integrate MainStreet with my existing tools?</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600">
                  Yes! MainStreet integrates seamlessly with Google Calendar for scheduling, Stripe for payments, and offers webhook support for custom integrations. We also provide API access for advanced users and can connect with popular tools like QuickBooks, Mailchimp, and social media platforms.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border-b border-gray-100">
                <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-lg font-semibold text-gray-900">How quickly can I get started with MainStreet?</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600">
                  You can be up and running in under 30 minutes! Our guided 8-step onboarding process helps you set up your business profile, services, pricing, availability, and integrations. Most businesses start taking bookings within the first hour of setup.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-lg font-semibold text-gray-900">What support do you provide during setup and beyond?</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600">
                  We provide comprehensive support including live chat during setup, video tutorials, detailed documentation, and ongoing customer success management. Our team is available to help with custom configurations, training your staff, and optimizing your booking process for maximum efficiency.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <Logo size="lg" theme="dark" className="cursor-pointer" />
            </div>
            
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 mb-8 md:mb-0">
              <div className="flex space-x-8">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Features</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Support</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
              </div>
              
              {/* Social Media Links */}
              <div className="flex items-center space-x-4">
                <a 
                  href="https://instagram.com/menupro.biz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="https://twitter.com/menupro.biz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Follow us on Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400">
            <p>&copy; 2024 MainStreet. All rights reserved.</p>
            <div className="mt-4 md:mt-0 flex items-center space-x-1">
              <span className="text-sm">Follow us:</span>
              <a 
                href="https://instagram.com/menupro.biz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                @menupro.biz
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}