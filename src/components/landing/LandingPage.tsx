import React, { useState } from 'react';
import { pricingPlans } from '../../data/mockData';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onSignIn }) => {
  const [selectedRegion, setSelectedRegion] = useState('london');

  const regions = [
    { id: 'london', name: 'London', centres: 15, color: 'bg-primary-500' },
    { id: 'birmingham', name: 'Birmingham', centres: 8, color: 'bg-secondary-500' },
    { id: 'manchester', name: 'Manchester', centres: 12, color: 'bg-accent-500' },
    { id: 'leeds', name: 'Leeds', centres: 6, color: 'bg-primary-600' },
    { id: 'bristol', name: 'Bristol', centres: 4, color: 'bg-secondary-600' },
    { id: 'liverpool', name: 'Liverpool', centres: 5, color: 'bg-accent-600' }
  ];

  const stats = [
    { label: 'Active Users', value: '12,847', icon: 'bi-people' },
    { label: 'Tests Booked', value: '8,923', icon: 'bi-calendar-check' },
    { label: 'Success Rate', value: '94%', icon: 'bi-trophy' },
    { label: 'Avg. Wait Reduction', value: '67%', icon: 'bi-clock-history' }
  ];

  const features = [
    {
      icon: 'bi-radar',
      title: 'Real-Time Monitoring',
      description: 'Our advanced system scans DVSA booking sites every minute to catch cancellations the moment they appear.'
    },
    {
      icon: 'bi-lightning-charge',
      title: 'Instant Alerts',
      description: 'Get notified via email, SMS, or push notifications within seconds of a slot becoming available.'
    },
    {
      icon: 'bi-geo-alt',
      title: 'Multi-Centre Coverage',
      description: 'Monitor multiple test centres simultaneously across all UK regions to maximize your chances.'
    },
    {
      icon: 'bi-shield-check',
      title: 'DVSA Compliant',
      description: 'Fully compliant with DVSA terms of service and designed to respect their systems.'
    },
    {
      icon: 'bi-graph-up',
      title: 'Smart Analytics',
      description: 'Track availability patterns and get insights on the best times to find slots.'
    },
    {
      icon: 'bi-headset',
      title: '24/7 Support',
      description: 'Our dedicated support team is here to help you succeed in booking your test.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-2 rounded-lg">
                <i className="bi bi-car-front text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-neutral-900">DVSA Monitor</h1>
                <p className="text-xs text-neutral-500">Test Slot Finder</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-neutral-600 hover:text-neutral-900 font-medium">Features</a>
              <a href="#pricing" className="text-neutral-600 hover:text-neutral-900 font-medium">Pricing</a>
              <a href="#regions" className="text-neutral-600 hover:text-neutral-900 font-medium">Coverage</a>
              <button
                onClick={onSignIn}
                className="text-secondary-600 hover:text-secondary-700 font-medium"
              >
                Sign In
              </button>
              <Button onClick={onGetStarted} size="sm">
                Get Started Free
              </Button>
            </div>

            <div className="md:hidden">
              <Button onClick={onGetStarted} size="sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="primary" size="md">
                  <i className="bi bi-star-fill mr-1"></i>
                  #1 DVSA Test Slot Finder
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                  Find Your
                  <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"> Driving Test </span>
                  Slot Faster
                </h1>
                <p className="text-xl text-neutral-600 leading-relaxed">
                  Stop refreshing the DVSA website manually. Our intelligent monitoring system finds cancelled test slots and alerts you instantly, helping you book your test weeks or months earlier.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={onGetStarted} size="lg" className="text-lg px-8 py-4">
                  <i className="bi bi-rocket-takeoff mr-2"></i>
                  Start Monitoring Free
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-lg px-8 py-4"
                >
                  <i className="bi bi-play-circle mr-2"></i>
                  See How It Works
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neutral-900">12,847</div>
                  <div className="text-sm text-neutral-600">Happy Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-neutral-900">94%</div>
                  <div className="text-sm text-neutral-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-neutral-900">67%</div>
                  <div className="text-sm text-neutral-600">Wait Reduction</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 animate-float">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-neutral-900">Available Test Slots</h3>
                    <Badge variant="success">5 Found</Badge>
                  </div>
                  
                  {[
                    { centre: 'Wood Green', date: 'Feb 15', time: '09:30', status: 'new' },
                    { centre: 'Barking', date: 'Feb 18', time: '14:15', status: 'new' },
                    { centre: 'Hendon', date: 'Feb 22', time: '11:45', status: 'hot' }
                  ].map((slot, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                      <div>
                        <div className="font-medium text-neutral-900">{slot.centre}</div>
                        <div className="text-sm text-neutral-600">{slot.date} at {slot.time}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {slot.status === 'new' && <Badge variant="success" size="sm">New</Badge>}
                        {slot.status === 'hot' && <Badge variant="warning" size="sm">Hot</Badge>}
                        <Button size="sm">Book</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Floating notification */}
              <div className="absolute -top-4 -right-4 bg-primary-500 text-white p-3 rounded-lg shadow-lg animate-bounce-slow">
                <div className="flex items-center space-x-2">
                  <i className="bi bi-bell-fill"></i>
                  <span className="text-sm font-medium">New slot found!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-primary-400 text-2xl`}></i>
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Why Choose DVSA Monitor?
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Our advanced monitoring system gives you the competitive edge in finding available driving test slots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center h-full">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className={`${feature.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Region Selector */}
      <section id="regions" className="py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Coverage Across the UK
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Monitor test centres in your area and beyond. Select your region to see available centres.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedRegion === region.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-neutral-200 bg-white hover:border-primary-300'
                }`}
              >
                <div className={`w-12 h-12 ${region.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <i className="bi bi-geo-alt text-white text-xl"></i>
                </div>
                <div className="font-semibold text-neutral-900">{region.name}</div>
                <div className="text-sm text-neutral-600">{region.centres} centres</div>
              </button>
            ))}
          </div>

          <Card className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-neutral-900 mb-2">
                Ready to Start Monitoring?
              </h3>
              <p className="text-neutral-600">
                Join thousands of successful learners who found their test slots faster with DVSA Monitor.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={onGetStarted} size="lg" className="px-8">
                <i className="bi bi-rocket-takeoff mr-2"></i>
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                <i className="bi bi-telephone mr-2"></i>
                Contact Sales
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Choose the plan that fits your needs. All plans include our core monitoring features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative h-full ${
                  plan.popular ? 'ring-2 ring-primary-500 shadow-xl' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge variant="primary">Most Popular</Badge>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-neutral-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-neutral-900">{plan.price}</span>
                    <span className="text-neutral-600">/{plan.period}</span>
                  </div>
                  <p className="text-neutral-600">{plan.description}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <i className="bi bi-check-circle-fill text-primary-500"></i>
                      <span className="text-neutral-700">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations.map((limitation, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <i className="bi bi-x-circle text-neutral-400"></i>
                      <span className="text-neutral-500">{limitation}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={onGetStarted}
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full"
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-neutral-600 mb-4">
              All plans include a 14-day free trial. No credit card required.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-neutral-500">
              <span className="flex items-center">
                <i className="bi bi-shield-check mr-1"></i>
                GDPR Compliant
              </span>
              <span className="flex items-center">
                <i className="bi bi-lock mr-1"></i>
                Secure Payments
              </span>
              <span className="flex items-center">
                <i className="bi bi-arrow-clockwise mr-1"></i>
                Cancel Anytime
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Book Your Test Faster?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join over 12,000 learners who have successfully booked their driving tests using our monitoring service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onGetStarted}
              variant="secondary"
              size="lg"
              className="bg-white text-primary-600 hover:bg-neutral-50 px-8"
            >
              <i className="bi bi-rocket-takeoff mr-2"></i>
              Start Your Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary-600 px-8"
            >
              <i className="bi bi-chat-dots mr-2"></i>
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-2 rounded-lg">
                  <i className="bi bi-car-front text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold">DVSA Monitor</h3>
                  <p className="text-xs text-neutral-400">Test Slot Finder</p>
                </div>
              </div>
              <p className="text-neutral-400">
                The UK's most trusted driving test slot monitoring service.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                <li><a href="#regions" className="hover:text-white">Coverage</a></li>
                <li><a href="#" className="hover:text-white">API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#" className="hover:text-white">Help Centre</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Status</a></li>
                <li><a href="#" className="hover:text-white">Community</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">GDPR</a></li>
                <li><a href="#" className="hover:text-white">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-neutral-400 text-sm">
              © 2024 DVSA Monitor. All rights reserved.
            </p>
            <p className="text-neutral-500 text-xs mt-4 sm:mt-0">
              Powered by Websparks AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
