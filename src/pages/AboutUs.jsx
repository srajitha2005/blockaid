import React from 'react';
import Card from '../components/Card';
import { 
  Heart, 
  Users, 
  Target, 
  Award,
  Github,
  Linkedin,
  Mail,
  Globe,
  Shield,
  Zap,
  TrendingUp
} from 'lucide-react';

const AboutUs = () => {
  const teamMembers = [
    {
      name: 'Alex Chen',
      role: 'Founder & CEO',
      bio: 'Blockchain enthusiast with 8+ years in fintech. Previously led engineering at crypto startups.',
      avatar: '👨‍💻',
      social: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        email: 'alex@blockaid.com'
      }
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      bio: 'Full-stack developer passionate about using technology for social good. Expert in smart contracts.',
      avatar: '👩‍💻',
      social: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        email: 'sarah@blockaid.com'
      }
    },
    {
      name: 'Michael Rodriguez',
      role: 'Head of Operations',
      bio: 'Non-profit sector veteran with experience in donor relations and program management.',
      avatar: '👨‍💼',
      social: {
        linkedin: 'https://linkedin.com',
        email: 'michael@blockaid.com'
      }
    },
    {
      name: 'Dr. Aisha Patel',
      role: 'Impact Advisor',
      bio: 'Development economist specializing in measuring social impact and program effectiveness.',
      avatar: '👩‍🔬',
      social: {
        linkedin: 'https://linkedin.com',
        email: 'aisha@blockaid.com'
      }
    }
  ];

  const milestones = [
    { year: '2023', title: 'Project Inception', description: 'Founded BlockAid to address transparency issues in charitable giving.', icon: Heart },
    { year: '2024', title: 'Platform Beta Launch', description: 'Launched beta platform with first 50 verified beneficiaries.', icon: Zap },
    { year: '2024', title: 'Smart Contract Audit', description: 'Completed comprehensive security audit of all smart contracts.', icon: Shield },
    { year: '2025', title: 'Hackathon Success', description: 'Presenting at major blockchain hackathons to showcase our impact.', icon: Award }
  ];

  const values = [
    { title: 'Transparency', description: 'Every transaction is recorded on the blockchain for complete visibility.', icon: Shield },
    { title: 'Impact', description: 'We measure and report real-world outcomes to maximize social impact.', icon: Target },
    { title: 'Innovation', description: 'Using cutting-edge blockchain technology to solve real problems.', icon: Zap },
    { title: 'Community', description: 'Building a global network of donors, beneficiaries, and advocates.', icon: Users }
  ];

  const stats = [
    { label: 'Donations Processed', value: '$2.5M+', icon: TrendingUp },
    { label: 'Beneficiaries Served', value: '15,000+', icon: Users },
    { label: 'Countries Reached', value: '45', icon: Globe },
    { label: 'Transparency Score', value: '98%', icon: Shield }
  ];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-green-600">BlockAid</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing charitable giving through blockchain transparency, 
            connecting donors directly with beneficiaries and ensuring every donation 
            creates measurable impact.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16 text-center bg-white border border-gray-200">
          <div className="max-w-4xl mx-auto">
            <Heart className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              To create a transparent, efficient, and trustworthy platform for charitable giving 
              using blockchain technology. We believe that when donors can see exactly how their 
              contributions are used, and beneficiaries can receive funding directly without 
              intermediaries, we can maximize the positive impact of every dollar donated.
            </p>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {stats.map(({ label, value, icon: Icon }, index) => (
            <Card key={index} className="text-center bg-white border border-gray-200">
              <Icon className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">{value}</div>
              <div className="text-gray-700">{label}</div>
            </Card>
          ))}
        </div>

        {/* Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              The core principles that guide everything we do at BlockAid.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ title, description, icon: Icon }, index) => (
              <Card key={index} className="text-center group bg-white border border-gray-200 hover:border-green-600 transition-colors">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                  <Icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
                <p className="text-gray-700">{description}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
