import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Search, ExternalLink, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';


// Hardcoded Supabase config
const supabaseUrl = "https://teberpnsmlzmhsyuqftt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRlYmVycG5zbWx6bWhzeXVxZnR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5OTI5OTksImV4cCI6MjA3NDU2ODk5OX0.ouZhq-U45c-ZDeIvXq8cuHjEcBeN5zCtT68CRcG4fXQ";

const supabase = createClient(supabaseUrl, supabaseKey);




const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Fetch transactions from Supabase
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      alert('Failed to fetch transactions from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'failed': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-500';
      case 'pending': return 'bg-yellow-100 text-yellow-500';
      case 'failed': return 'bg-red-100 text-red-500';
      default: return 'bg-gray-100 text-gray-400';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'donation': return 'bg-blue-100 text-blue-500';
      case 'disbursement': return 'bg-green-100 text-green-500';
      case 'scholarship': return 'bg-purple-100 text-purple-500';
      default: return 'bg-gray-100 text-gray-400';
    }
  };

  // Filter transactions
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.donor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.beneficiary?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.id?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterType === 'all' || tx.type === filterType;

    return matchesSearch && matchesFilter;
  });

  // Stats
  const stats = {
    total: transactions.length,
    completed: transactions.filter((tx) => tx.status === 'completed').length,
    pending: transactions.filter((tx) => tx.status === 'pending').length,
    totalVolume: transactions
      .filter((tx) => tx.status === 'completed')
      .reduce((sum, tx) => sum + parseFloat(tx.amount || 0), 0)
      .toFixed(2),
  };

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center bg-white shadow">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-500">Total Transactions</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <div className="text-2xl font-bold text-green-500">{stats.completed}</div>
            <div className="text-sm text-gray-500">Completed</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <div className="text-2xl font-bold text-yellow-500">{stats.pending}</div>
            <div className="text-sm text-gray-500">Pending</div>
          </Card>
          <Card className="text-center bg-white shadow">
            <div className="text-2xl font-bold text-blue-500">{stats.totalVolume} ETH</div>
            <div className="text-sm text-gray-500">Total Volume</div>
          </Card>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by donor, beneficiary, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="donation">Donation</option>
            <option value="disbursement">Disbursement</option>
            <option value="scholarship">Scholarship</option>
          </select>
        </div>

        {/* Transaction List */}
        <div className="space-y-4">
          {loading ? (
            <p className="text-gray-500">Loading transactions...</p>
          ) : filteredTransactions.length === 0 ? (
            <Card className="text-center py-12 bg-white shadow">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Transactions Found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
            </Card>
          ) : (
            filteredTransactions.map((tx) => (
              <Card key={tx.id} className="hover:border-gray-300 transition-colors bg-white shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm text-gray-400">{tx.id}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(tx.type)}`}>
                        {tx.type?.charAt(0).toUpperCase() + tx.type?.slice(1)}
                      </span>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(tx.status)}
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(tx.status)}`}>
                          {tx.status?.charAt(0).toUpperCase() + tx.status?.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">From: </span>
                        <span className="text-gray-900">{tx.donor}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">To: </span>
                        <span className="text-gray-900">{tx.beneficiary}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xl font-semibold text-green-500">{tx.amount} ETH</div>
                    <div className="text-sm text-gray-500">{tx.amountUsd}</div>
                    <div className="text-xs text-gray-400 mt-1">{new Date(tx.date).toLocaleString()}</div>
                  </div>

                  <div className="lg:w-48 text-right">
                    {tx.blockNumber && <div className="text-xs text-gray-400 mb-1">Block: {tx.blockNumber}</div>}
                    {tx.gasUsed && <div className="text-xs text-gray-400 mb-2">Gas: {tx.gasUsed}</div>}
                    {tx.txHash && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(`https://etherscan.io/tx/${tx.txHash}`, '_blank')}
                        icon={<ExternalLink className="h-3 w-3" />}
                        className="text-xs text-gray-600 hover:text-green-500"
                      >
                        View on Etherscan
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
