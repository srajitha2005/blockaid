import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { 
  Shield, 
  Users, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  Eye, 
  UserCheck, 
  UserX,
  DollarSign,
  Calendar
} from 'lucide-react';

const AdminDashboard = ({ showAlert }) => {
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pendingApplications = [
    {
      id: 'APP001',
      type: 'beneficiary',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      organization: 'Rural Education Initiative',
      location: 'Kenya',
      requestedAmount: '10 ETH',
      submissionDate: '2025-01-10',
      documents: ['registration_cert.pdf', 'financial_report.pdf', 'impact_statement.pdf'],
      description: 'We are a non-profit organization working to provide quality education to children in rural areas of Kenya. We need funding for school supplies, teacher salaries, and infrastructure improvements.',
      beneficiaries: 250,
      established: '2018',
      status: 'pending',
    },
    {
      id: 'APP002',
      type: 'scholarship',
      name: 'Tech Innovation Fund',
      email: 'admin@techinnovation.org',
      organization: 'Tech Innovation Collective',
      location: 'Global',
      requestedAmount: '25 ETH',
      submissionDate: '2025-01-08',
      documents: ['501c3_status.pdf', 'program_outline.pdf', 'budget_breakdown.pdf'],
      description: 'Creating scholarships for underrepresented minorities pursuing computer science and engineering degrees.',
      beneficiaries: 500,
      established: '2020',
      status: 'pending',
    },
    {
      id: 'APP003',
      type: 'beneficiary',
      name: 'Dr. Michael Chen',
      email: 'mchen@healthclinic.org',
      organization: 'Community Health Clinic',
      location: 'Philippines',
      requestedAmount: '8 ETH',
      submissionDate: '2025-01-12',
      documents: ['medical_license.pdf', 'clinic_registration.pdf', 'patient_testimonials.pdf'],
      description: 'Providing free medical care to underserved communities in rural Philippines. Funds needed for medical supplies and equipment.',
      beneficiaries: 1200,
      established: '2015',
      status: 'pending',
    },
    {
      id: 'APP004',
      type: 'emergency',
      name: 'Disaster Relief Coalition',
      email: 'emergency@relief.org',
      organization: 'Global Disaster Relief',
      location: 'Multiple',
      requestedAmount: '50 ETH',
      submissionDate: '2025-01-14',
      documents: ['emergency_assessment.pdf', 'distribution_plan.pdf', 'verification_report.pdf'],
      description: 'Emergency relief for natural disaster victims. Immediate funding needed for food, water, and temporary shelter.',
      beneficiaries: 5000,
      established: '2010',
      status: 'urgent',
    },
  ];

  const systemStats = {
    totalDonations: '2,456.78',
    activeBeneficiaries: 156,
    pendingApprovals: pendingApplications.length,
    completedTransactions: 1247,
    platformFee: '0%',
    avgProcessingTime: '2.4 days',
  };

  const recentActivity = [
    {
      id: 1,
      type: 'approval',
      message: 'Approved beneficiary: Clean Water Initiative',
      timestamp: '2 hours ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'donation',
      message: 'Large donation received: 15 ETH to Education Fund',
      timestamp: '4 hours ago',
      status: 'info'
    },
    {
      id: 3,
      type: 'alert',
      message: 'Unusual transaction pattern detected',
      timestamp: '6 hours ago',
      status: 'warning'
    },
    {
      id: 4,
      type: 'approval',
      message: 'Rejected application: Insufficient documentation',
      timestamp: '8 hours ago',
      status: 'error'
    },
  ];

  const handleViewApplication = (application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const handleApproveApplication = (applicationId) => {
    showAlert(`Application ${applicationId} approved successfully!`, 'success');
  };

  const handleRejectApplication = (applicationId) => {
    showAlert(`Application ${applicationId} rejected.`, 'error');
  };

  const getApplicationTypeColor = (type) => {
    switch (type) {
      case 'beneficiary':
        return 'bg-blue-100 text-blue-500';
      case 'scholarship':
        return 'bg-purple-100 text-purple-500';
      case 'emergency':
        return 'bg-red-100 text-red-500';
      default:
        return 'bg-gray-100 text-gray-400';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'approval':
        return <UserCheck className="h-4 w-4" />;
      case 'donation':
        return <DollarSign className="h-4 w-4" />;
      case 'alert':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getActivityColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-green-500';
      case 'info':
        return 'text-blue-500';
      case 'warning':
        return 'text-yellow-500';
      case 'error':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Admin <span className="text-green-500">Dashboard</span>
            </h1>
            <p className="text-gray-600">
              Manage beneficiaries, monitor transactions, and oversee platform operations.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Shield className="h-4 w-4" />
            <span>Admin Panel</span>
          </div>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="text-center bg-white shadow">
            <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{systemStats.totalDonations} ETH</div>
            <div className="text-sm text-gray-500">Total Donations</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{systemStats.activeBeneficiaries}</div>
            <div className="text-sm text-gray-500">Active Beneficiaries</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{systemStats.pendingApprovals}</div>
            <div className="text-sm text-gray-500">Pending Approvals</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <CheckCircle className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{systemStats.completedTransactions}</div>
            <div className="text-sm text-gray-500">Completed Transactions</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <DollarSign className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{systemStats.platformFee}</div>
            <div className="text-sm text-gray-500">Platform Fee</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <Calendar className="h-8 w-8 text-indigo-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{systemStats.avgProcessingTime}</div>
            <div className="text-sm text-gray-500">Avg Processing Time</div>
          </Card>
        </div>

        {/* Pending Applications and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pending Applications */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Pending Applications</h2>
            <div className="space-y-4">
              {pendingApplications.map((application) => (
                <Card key={application.id} className="hover:border-gray-300 transition-colors bg-white shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-sm text-gray-400">{application.id}</span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getApplicationTypeColor(application.type)}`}>
                          {application.type.charAt(0).toUpperCase() + application.type.slice(1)}
                        </span>
                        {application.status === 'urgent' && (
                          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-500 animate-pulse">
                            URGENT
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{application.name}</h3>
                      <p className="text-sm text-gray-500 mb-1">{application.organization}</p>
                      <p className="text-sm text-gray-400">{application.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-green-500">{application.requestedAmount}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(application.submissionDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">{application.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>Beneficiaries: {application.beneficiaries.toLocaleString()}</span>
                    <span>Est. {application.established}</span>
                    <span>{application.documents.length} docs</span>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" size="sm" onClick={() => handleViewApplication(application)} icon={<Eye className="h-4 w-4" />} className="flex-1">
                      Review
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => handleApproveApplication(application.id)} icon={<UserCheck className="h-4 w-4" />}>
                      Approve
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleRejectApplication(application.id)} icon={<UserX className="h-4 w-4" />}>
                      Reject
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
            <Card className="bg-white shadow">
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-b-0">
                    <div className={`p-2 rounded-full bg-gray-100 ${getActivityColor(activity.status)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 mb-1">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button variant="ghost" className="w-full">
                  View All Activity
                </Button>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6 bg-white shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm">Export Report</Button>
                <Button variant="outline" size="sm">System Backup</Button>
                <Button variant="outline" size="sm">User Analytics</Button>
                <Button variant="outline" size="sm">Settings</Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Application Detail Modal */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Application Details - ${selectedApplication?.id}`} maxWidth="max-w-4xl">
          {selectedApplication && (
            <div className="space-y-6">
              {/* Basic Info & Request Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
                  <div className="space-y-3 text-sm">
                    <div><span className="text-gray-500">Name:</span><span className="ml-2 text-gray-900">{selectedApplication.name}</span></div>
                    <div><span className="text-gray-500">Email:</span><span className="ml-2 text-gray-900">{selectedApplication.email}</span></div>
                    <div><span className="text-gray-500">Organization:</span><span className="ml-2 text-gray-900">{selectedApplication.organization}</span></div>
                    <div><span className="text-gray-500">Location:</span><span className="ml-2 text-gray-900">{selectedApplication.location}</span></div>
                    <div><span className="text-gray-500">Established:</span><span className="ml-2 text-gray-900">{selectedApplication.established}</span></div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Request Details</h4>
                  <div className="space-y-3 text-sm">
                    <div><span className="text-gray-500">Type:</span><span className={`ml-2 px-2 py-1 text-xs rounded-full ${getApplicationTypeColor(selectedApplication.type)}`}>{selectedApplication.type.charAt(0).toUpperCase() + selectedApplication.type.slice(1)}</span></div>
                    <div><span className="text-gray-500">Amount:</span><span className="ml-2 text-green-500 font-semibold">{selectedApplication.requestedAmount}</span></div>
                    <div><span className="text-gray-500">Beneficiaries:</span><span className="ml-2 text-gray-900">{selectedApplication.beneficiaries.toLocaleString()}</span></div>
                    <div><span className="text-gray-500">Submitted:</span><span className="ml-2 text-gray-900">{new Date(selectedApplication.submissionDate).toLocaleDateString()}</span></div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Project Description</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{selectedApplication.description}</p>
              </div>

              {/* Documents */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Supporting Documents</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {selectedApplication.documents.map((doc, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-blue-500 text-xs font-bold">PDF</span>
                      </div>
                      <span className="text-sm text-gray-900 truncate">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-6 border-t border-gray-200">
                <Button variant="secondary" onClick={() => { handleApproveApplication(selectedApplication.id); setIsModalOpen(false); }} icon={<UserCheck className="h-4 w-4" />} className="flex-1">Approve Application</Button>
                <Button variant="danger" onClick={() => { handleRejectApplication(selectedApplication.id); setIsModalOpen(false); }} icon={<UserX className="h-4 w-4" />} className="flex-1">Reject Application</Button>
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default AdminDashboard;
