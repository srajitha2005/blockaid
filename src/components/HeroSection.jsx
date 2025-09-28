import React from 'react';
import { ArrowRight, Shield, TrendingUp, Users, Zap } from 'lucide-react';
import Button from './Button';

const HeroSection = () => {
  const features = [
    { icon: Shield, text: 'Transparent Transactions' },
    { icon: TrendingUp, text: 'Real-time Impact Tracking' },
    { icon: Users, text: 'Direct Beneficiary Support' },
    { icon: Zap, text: 'Instant Blockchain Verification' },
  ];

  return (
    <div className="relative overflow-hidden bg-white text-gray-900">
      {/* Optional Background Pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
          <span className="block">Transparent Blockchain</span>
          <span className="block text-green-600">Donations for Everyone</span>
        </h1>

        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
          Revolutionize charitable giving with blockchain transparency. Track every donation,
          verify impact, and connect directly with beneficiaries through our decentralized platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            size="xl"
            icon={<ArrowRight className="h-5 w-5" />}
            onClick={() => window.location.href = '/donate'}
          >
            Start Donating
          </Button>
          <Button
            variant="outline"
            size="xl"
            onClick={() => window.location.href = '/scholarships'}
          >
            Apply for Scholarships
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {features.map(({ icon: Icon, text }, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors duration-300">
                <Icon className="h-8 w-8 text-green-600" />
              </div>
              <span className="text-gray-700 font-medium">{text}</span>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">$2.5M</div>
            <div className="text-gray-600">Total Donated</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">15,000+</div>
            <div className="text-gray-600">Beneficiaries Helped</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">98%</div>
            <div className="text-gray-600">Transparency Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
