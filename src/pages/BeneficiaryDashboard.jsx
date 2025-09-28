import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { 
  Heart,
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Users,
  Calendar,
  Download,
  Eye,
  AlertCircle
} from 'lucide-react';

const BeneficiaryDashboard = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');

  const beneficiaryProfile = {
    name: 'Sarah Johnson',
    organization: 'Rural Education Initiative',
    location: 'Nairobi, Kenya',
    established: 'January 2018',
    description: 'Providing quality education to children in rural areas of Kenya through innovative teaching methods and technology integration.',
    verified: true,
    category: 'Education',
  };

  const donationStats = {
    totalReceived: '47.3',
    totalReceivedUsd: '$165,550',
    currentMonth: '12.5',
    currentMonthUsd: '$43,750',
    totalDonors: 234,
    pendingDisbursements: '3.2',
    completedProjects: 8,
    activeProjects: 3,
  };

  const recentDonations = [
    { id: 'DON001', donor: 'Alice Johnson', amount: '2.5 ETH', amountUsd: '$8,750', date: '2025-01-15', message: 'Keep up the great work in education!', status: 'completed', txHash: '0x1234567890abcdef1234567890abcdef12345678' },
    { id: 'DON002', donor: 'Anonymous', amount: '1.0 ETH', amountUsd: '$3,500', date: '2025-01-14', message: 'Education is the key to a better future.', status: 'completed', txHash: '0xabcdef1234567890abcdef1234567890abcdef12' },
    { id: 'DON003', donor: 'Tech Community DAO', amount: '5.0 ETH', amountUsd: '$17,500', date: '2025-01-13', message: 'Supporting STEM education initiatives.', status: 'pending', txHash: '0x567890abcdef1234567890abcdef1234567890ab' },
    { id: 'DON004', donor: 'Global Education Fund', amount: '0.8 ETH', amountUsd: '$2,800', date: '2025-01-12', message: 'Thank you for your dedication to children.', status: 'completed', txHash: '0x890abcdef1234567890abcdef1234567890abcdef' },
  ];

  const projectUpdates = [
    { id: 1, title: 'New Computer Lab Setup', progress: 75, fundsUsed: '8.5 ETH', lastUpdate: '2025-01-10', status: 'in-progress', description: 'Setting up a new computer lab with 20 computers for students.' },
    { id: 2, title: 'Teacher Training Program', progress: 100, fundsUsed: '4.2 ETH', lastUpdate: '2025-01-05', status: 'completed', description: 'Completed training program for 15 teachers on modern teaching methods.' },
    { id: 3, title: 'School Library Renovation', progress: 30, fundsUsed: '2.1 ETH', lastUpdate: '2025-01-14', status: 'in-progress', description: 'Renovating the school library to create a better learning environment.' },
  ];

  const impactMetrics = [
    { label: 'Students Reached', value: '1,247', icon: Users, color: 'text-blue-500' },
    { label: 'Schools Supported', value: '23', icon: Heart, color: 'text-green-500' },
    { label: 'Teachers Trained', value: '89', icon: Users, color: 'text-purple-500' },
    { label: 'Books Distributed', value: '3,456', icon: Heart, color: 'text-yellow-500' },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'in-progress':
        return <TrendingUp className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-500';
      case 'pending':
        return 'bg-yellow-100 text-yellow-500';
      case 'in-progress':
        return 'bg-blue-100 text-blue-500';
      default:
        return 'bg-gray-100 text-gray-400';
    }
  };

  const chartData = {
    month: [
      { period: 'Week 1', amount: 2.3 },
      { period: 'Week 2', amount: 4.1 },
      { period: 'Week 3', amount: 3.7 },
      { period: 'Week 4', amount: 2.4 },
    ],
    quarter: [
      { period: 'Month 1', amount: 12.5 },
      { period: 'Month 2', amount: 18.2 },
      { period: 'Month 3', amount: 16.6 },
    ],
    year: [
      { period: 'Q1', amount: 47.3 },
      { period: 'Q2', amount: 52.1 },
      { period: 'Q3', amount: 45.8 },
      { period: 'Q4', amount: 38.9 },
    ],
  };

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Beneficiary <span className="text-green-500">Dashboard</span>
            </h1>
            <p className="text-gray-600">
              Track your donations, manage projects, and share impact updates.
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            {beneficiaryProfile.verified && (
              <div className="flex items-center space-x-2 px-3 py-2 bg-green-100 border border-green-200 rounded-lg">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-green-500 text-sm">Verified</span>
              </div>
            )}
            <Button variant="outline" size="sm">Edit Profile</Button>
          </div>
        </div>

        {/* Profile Overview */}
        <Card className="mb-8 bg-white shadow">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <Heart className="h-12 w-12 text-green-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">{beneficiaryProfile.organization}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <span className="text-gray-500 text-sm">Contact Person:</span>
                  <div className="text-gray-900">{beneficiaryProfile.name}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Location:</span>
                  <div className="text-gray-900">{beneficiaryProfile.location}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Established:</span>
                  <div className="text-gray-900">{beneficiaryProfile.established}</div>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{beneficiaryProfile.description}</p>
            </div>
          </div>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="text-center bg-white shadow">
            <DollarSign className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{donationStats.totalReceived} ETH</div>
            <div className="text-sm text-gray-500">Total Received</div>
            <div className="text-xs text-gray-400 mt-1">{donationStats.totalReceivedUsd}</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{donationStats.currentMonth} ETH</div>
            <div className="text-sm text-gray-500">This Month</div>
            <div className="text-xs text-gray-400 mt-1">{donationStats.currentMonthUsd}</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <Users className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{donationStats.totalDonors}</div>
            <div className="text-sm text-gray-500">Total Donors</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{donationStats.pendingDisbursements} ETH</div>
            <div className="text-sm text-gray-500">Pending</div>
          </Card>
        </div>

        {/* Donation Chart + Impact Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Donation Chart */}
          <Card className="bg-white shadow">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Donation Trends</h3>
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="bg-gray-100 border border-gray-300 rounded-lg px-3 py-1 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
            <div className="space-y-4">
              {chartData[selectedTimeframe].map((data, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-16 text-sm text-gray-500">{data.period}</div>
                  <div className="flex-1 mx-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(data.amount / 20) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-16 text-sm text-gray-900 text-right">{data.amount} ETH</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Impact Metrics */}
          <Card className="bg-white shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Impact Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              {impactMetrics.map((metric, index) => (
                <div key={index} className="text-center p-4 bg-gray-100 rounded-lg">
                  <metric.icon className={`h-8 w-8 mx-auto mb-2 ${metric.color}`} />
                  <div className="text-xl font-bold text-gray-900">{metric.value}</div>
                  <div className="text-xs text-gray-500">{metric.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Donations + Project Updates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Donations */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Recent Donations</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentDonations.map((donation) => (
                <Card key={donation.id} className="hover:border-gray-300 transition-colors bg-white shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Heart className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{donation.donor}</div>
                        <div className="text-xs text-gray-500">{new Date(donation.date).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-500">{donation.amount}</div>
                      <div className="text-xs text-gray-500">{donation.amountUsd}</div>
                    </div>
                  </div>
                  {donation.message && (
                    <p className="text-sm text-gray-600 mb-3 italic">"{donation.message}"</p>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      {getStatusIcon(donation.status)}
                      <span className={`px-2 py-1 rounded-full ${getStatusColor(donation.status)}`}>
                        {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-3 w-3 mr-1" /> Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Project Updates */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Project Updates</h3>
              <Button variant="outline" size="sm">Add Update</Button>
            </div>
            <div className="space-y-4">
              {projectUpdates.map((project) => (
                <Card key={project.id} className="bg-white shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{project.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(project.status)}`}>
                      {project.status.replace('-', ' ').charAt(0).toUpperCase() + project.status.replace('-', ' ').slice(1)}
                    </span>
                  </div>
                  <div className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Progress</span>
                      <span className="text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full transition-all duration-300" style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Funds Used: {project.fundsUsed}</span>
                    <span>Updated: {new Date(project.lastUpdate).toLocaleDateString()}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <Card className="mt-8 text-center bg-white shadow">
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Button icon={<Download className="h-4 w-4" />}>Download Impact Report</Button>
            <Button variant="outline" icon={<Users className="h-4 w-4" />}>Thank Donors</Button>
            <Button variant="ghost" icon={<Calendar className="h-4 w-4" />}>Schedule Update</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BeneficiaryDashboard;
