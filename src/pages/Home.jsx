import React from 'react';
import HeroSection from '../components/HeroSection';
import Card from '../components/Card';
import Button from '../components/Button';
import { Heart, Shield, Globe, Users, Zap, TrendingUp } from 'lucide-react';

const Home = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'Complete Transparency',
      description: 'Every transaction is recorded on the blockchain, providing full visibility into how donations are used.',
    },
    {
      icon: Zap,
      title: 'Instant Verification',
      description: 'Smart contracts automatically verify and distribute funds based on predetermined criteria.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Connect with beneficiaries worldwide without traditional banking limitations.',
    },
    {
      icon: Users,
      title: 'Direct Impact',
      description: 'Bypass intermediaries and ensure donations reach intended recipients directly.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Scholarship Recipient',
      quote: 'BlockAid helped me receive funding for my education directly and transparently. I can track every donation and show my gratitude to supporters.',
    },
    {
      name: 'Michael Chen',
      role: 'Regular Donor',
      quote: 'Finally, a platform where I can see exactly how my donations are being used. The blockchain transparency gives me complete confidence.',
    },
    {
      name: 'Dr. Amara Okafor',
      role: 'NGO Director',
      quote: 'BlockAid has revolutionized how we receive and manage donations. The automated verification saves us countless hours.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <HeroSection />

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose BlockAid?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the future of charitable giving with our blockchain-powered platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <Card key={index} className="text-center group bg-white border border-gray-200 shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors duration-300">
                  <Icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How BlockAid Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple, transparent, and secure donation process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center bg-white border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Connect Wallet</h3>
              <p className="text-gray-600">
                Connect your MetaMask wallet to start making transparent donations on the blockchain.
              </p>
            </Card>

            <Card className="text-center bg-white border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Choose Beneficiary</h3>
              <p className="text-gray-600">
                Select from verified beneficiaries or scholarship programs that match your giving preferences.
              </p>
            </Card>

            <Card className="text-center bg-white border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Track Impact</h3>
              <p className="text-gray-600">
                Monitor your donation's journey and see real-time updates on how it's making a difference.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What People Say
            </h2>
            <p className="text-xl text-gray-600">
              Hear from our community of donors and beneficiaries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ name, role, quote }, index) => (
              <Card key={index} className="bg-white border border-gray-200 shadow-sm">
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-green-600" />
                  </div>
                  <blockquote className="text-gray-600 mb-6 italic">
                    "{quote}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-gray-900">{name}</div>
                    <div className="text-sm text-gray-500">{role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-gradient-to-r from-green-100 to-blue-100 border border-gray-200 shadow-sm">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of donors who are changing lives through transparent, blockchain-powered giving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => window.location.href = '/donate'}
              >
                Start Donating Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.location.href = '/scholarships'}
              >
                Explore Scholarships
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
