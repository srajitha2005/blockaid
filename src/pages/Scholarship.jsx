// src/components/Scholarship.js
import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { GraduationCap, MapPin, Calendar, Users, Award, Upload } from 'lucide-react';
import { supabase } from '../supabaseClient';

const Scholarship = ({ showAlert }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    email: '',
    phone: '',
    university: '',
    major: '',
    year: '',
    gpa: '',
    essay: '',
    proofDocument: null,
  });

  const scholarships = [
    {
      id: 1,
      title: 'Tech Innovation Scholarship',
      provider: 'BlockAid Foundation',
      amount: '5 ETH',
      amountUsd: '$17,500',
      deadline: '2025-03-15',
      location: 'Global',
      applicants: 234,
      available: 10,
      category: 'Technology',
      description: 'Supporting innovative students pursuing computer science, engineering, or related tech fields.',
      requirements: [
        'Must be enrolled in a computer science or engineering program',
        'Minimum 3.5 GPA',
        'Submit a project portfolio',
        'Write a 500-word essay on blockchain technology'
      ],
      benefits: [
        'Full tuition coverage for one academic year',
        'Mentorship from industry professionals',
        'Internship opportunities',
        'Access to exclusive tech workshops'
      ]
    },
    {
      id: 2,
      title: 'Sustainable Development Scholarship',
      provider: 'EcoFuture DAO',
      amount: '3 ETH',
      amountUsd: '$10,500',
      deadline: '2025-02-28',
      location: 'Africa, Asia',
      applicants: 189,
      available: 15,
      category: 'Environment',
      description: 'Empowering students working on environmental and sustainability projects.',
      requirements: [
        'Must be from Africa or Asia',
        'Working on environmental projects',
        'Minimum 3.0 GPA',
        'Community service involvement'
      ],
      benefits: [
        'Research funding',
        'Conference attendance opportunities',
        'Networking with environmental leaders',
        'Project implementation support'
      ]
    },
    {
      id: 3,
      title: 'Women in STEM Scholarship',
      provider: 'FemTech Alliance',
      amount: '4 ETH',
      amountUsd: '$14,000',
      deadline: '2025-04-01',
      location: 'Global',
      applicants: 156,
      available: 8,
      category: 'STEM',
      description: 'Supporting women pursuing careers in science, technology, engineering, and mathematics.',
      requirements: [
        'Must identify as female',
        'Enrolled in STEM program',
        'Minimum 3.2 GPA',
        'Leadership experience'
      ],
      benefits: [
        'Tuition assistance',
        'Career mentorship program',
        'Industry networking events',
        'Skills development workshops'
      ]
    },
    {
      id: 4,
      title: 'Global Health Innovation Scholarship',
      provider: 'HealthChain Initiative',
      amount: '6 ETH',
      amountUsd: '$21,000',
      deadline: '2025-03-30',
      location: 'Global',
      applicants: 98,
      available: 5,
      category: 'Healthcare',
      description: 'Supporting students developing innovative healthcare solutions using blockchain technology.',
      requirements: [
        'Medical or health-related field of study',
        'Blockchain project experience',
        'Minimum 3.6 GPA',
        'Healthcare innovation proposal'
      ],
      benefits: [
        'Full research funding',
        'Access to medical blockchain platforms',
        'Hospital partnership opportunities',
        'Publication support'
      ]
    }
  ];

  const handleApply = (scholarship) => {
    setSelectedScholarship(scholarship);
    setIsModalOpen(true);
  };

  const handleSubmitApplication = async () => {
    const requiredFields = ['name', 'email', 'phone', 'university', 'major', 'year', 'gpa', 'essay'];
    const missingFields = requiredFields.filter(field => !applicationForm[field]);

    if (missingFields.length > 0) {
      showAlert('Please fill in all required fields', 'error');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('scholarship_details')
        .insert([
          {
            scholarship_id: selectedScholarship.id,
            name: applicationForm.name,
            email: applicationForm.email,
            phone: applicationForm.phone,
            university: applicationForm.university,
            major: applicationForm.major,
            year: applicationForm.year,
            gpa: applicationForm.gpa,
            essay: applicationForm.essay,
            proof_document: applicationForm.proofDocument || null,
          }
        ]);

      if (error) {
        console.error(error);
        showAlert('Failed to submit application', 'error');
        return;
      }

      showAlert(`Application submitted successfully for ${selectedScholarship.title}!`, 'success');
      setIsModalOpen(false);
      setApplicationForm({
        name: '',
        email: '',
        phone: '',
        university: '',
        major: '',
        year: '',
        gpa: '',
        essay: '',
        proofDocument: null,
      });
      setSelectedScholarship(null);

    } catch (err) {
      console.error(err);
      showAlert('Unexpected error occurred', 'error');
    }
  };

  const handleFormChange = (field, value) => {
    setApplicationForm(prev => ({ ...prev, [field]: value }));
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': 'bg-blue-100 text-blue-600',
      'Environment': 'bg-green-100 text-green-600',
      'STEM': 'bg-purple-100 text-purple-600',
      'Healthcare': 'bg-red-100 text-red-600',
    };
    return colors[category] || 'bg-gray-100 text-gray-600';
  };

  const isDeadlineSoon = (deadline) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    const diffDays = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
    return diffDays <= 30;
  };

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="text-green-500">Blockchain</span> Scholarships
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Apply for transparent, blockchain-powered scholarships. All applications and funding 
            are processed through smart contracts for complete transparency.
          </p>
        </div>

        {/* Scholarships Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {scholarships.map((sch) => (
            <Card key={sch.id} className="h-full bg-white shadow">
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{sch.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">by {sch.provider}</p>
                    <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(sch.category)}`}>
                      {sch.category}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-500">{sch.amount}</div>
                    <div className="text-sm text-gray-500">{sch.amountUsd}</div>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 flex-1">{sch.description}</p>
                <Button onClick={() => handleApply(sch)} className="w-full" icon={<GraduationCap className="h-4 w-4" />}>
                  Apply Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Application Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Apply for ${selectedScholarship?.title}`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-6">
            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['name','email','phone','university','major','year','gpa'].map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    value={applicationForm[field]}
                    onChange={(e)=>handleFormChange(field, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Essay</label>
              <textarea
                value={applicationForm.essay}
                onChange={(e) => handleFormChange('essay', e.target.value)}
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <Button onClick={handleSubmitApplication} className="w-full">Submit Application</Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Scholarship;
