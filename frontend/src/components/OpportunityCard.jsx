import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const OpportunityCard = ({ opportunity, onEdit, onDelete }) => {
  const { user } = useContext(AuthContext);
  const isOwner = user && opportunity.owner && opportunity.owner._id === user._id;

  const stageColors = {
    'New': 'bg-blue-100 text-blue-800',
    'Contacted': 'bg-yellow-100 text-yellow-800',
    'Qualified': 'bg-purple-100 text-purple-800',
    'Proposal Sent': 'bg-indigo-100 text-indigo-800',
    'Won': 'bg-green-100 text-green-800',
    'Lost': 'bg-red-100 text-red-800',
  };

  const priorityColors = {
    'Low': 'bg-gray-100 text-gray-800',
    'Medium': 'bg-yellow-100 text-yellow-800',
    'High': 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{opportunity.customerName}</h3>
            <p className="text-sm text-gray-500 mt-1">{opportunity.requirement}</p>
          </div>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stageColors[opportunity.stage]}`}>
            {opportunity.stage}
          </span>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Value:</span>
            <span className="ml-2 font-medium text-gray-900">${opportunity.estimatedValue?.toLocaleString() || 0}</span>
          </div>
          <div>
            <span className="text-gray-500">Priority:</span>
            <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColors[opportunity.priority]}`}>
              {opportunity.priority}
            </span>
          </div>
          <div>
            <span className="text-gray-500">Follow-up:</span>
            <span className="ml-2 text-gray-900">
              {opportunity.nextFollowUpDate ? new Date(opportunity.nextFollowUpDate).toLocaleDateString() : 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-gray-500">Owner:</span>
            <span className="ml-2 text-gray-900">{opportunity.owner?.name || 'Unknown'}</span>
          </div>
        </div>
      </div>
      
      {isOwner && (
        <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex justify-end space-x-3">
          <button 
            onClick={() => onEdit(opportunity)} 
            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(opportunity._id)} 
            className="text-red-600 hover:text-red-900 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default OpportunityCard;
