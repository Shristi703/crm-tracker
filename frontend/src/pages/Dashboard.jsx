import { useState, useEffect } from 'react';
import api from '../services/api';
import OpportunityCard from '../components/OpportunityCard';
import OpportunityForm from '../components/OpportunityForm';

const Dashboard = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingOpportunity, setEditingOpportunity] = useState(null);

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const res = await api.get('/opportunities');
      setOpportunities(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load opportunities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const handleEdit = (opportunity) => {
    setEditingOpportunity(opportunity);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this opportunity?')) {
      try {
        await api.delete(`/opportunities/${id}`);
        setOpportunities(opportunities.filter(opp => opp._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete');
      }
    }
  };

  const handleSaveForm = () => {
    setShowForm(false);
    setEditingOpportunity(null);
    fetchOpportunities();
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingOpportunity(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Opportunity Pipeline</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
        >
          + Add Opportunity
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6">{error}</div>}

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : opportunities.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No opportunities found. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opp) => (
            <OpportunityCard 
              key={opp._id} 
              opportunity={opp} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
            />
          ))}
        </div>
      )}

      {showForm && (
        <OpportunityForm 
          opportunity={editingOpportunity} 
          onClose={handleCloseForm} 
          onSave={handleSaveForm} 
        />
      )}
    </div>
  );
};

export default Dashboard;
