import React from 'react';
import { Eye, Trash2, Download, Clock, User, Building } from 'lucide-react';
import { getProposals, deleteProposal } from '../utils/storage';
import { ProposalData } from '../types';

interface Props {
  onView: (proposal: ProposalData) => void;
  onDelete: (id: string) => void;
  onToast?: (type: 'success' | 'error' | 'info', message: string) => void;
}

const History: React.FC<Props> = ({ onView, onDelete, onToast }) => {
  const proposals = getProposals();

  if (proposals.length === 0) {
    return (
      <div className="glass-card p-12 text-center animate-fade-in">
        <Clock size={48} className="mx-auto mb-4 text-slate-400" />
        <h3 className="text-xl font-bold mb-2 text-slate-900">No Proposals Found</h3>
        <p className="text-slate-500">You haven't generated any proposals yet.</p>
      </div>
    );
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this proposal?')) {
      onDelete(id);
      onToast?.('info', 'Proposal deleted successfully');
      window.location.reload(); // Simple way to refresh for now
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {proposals.map(p => (
        <div key={p.id} className="glass-card group hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-gradient-to-r from-primary to-pink-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                {p.service}
              </span>
              <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-2 py-1 rounded-full">{new Date(p.createdAt).toLocaleDateString()}</span>
            </div>
            
            <h3 className="text-xl font-black mb-2 text-slate-900 group-hover:text-primary transition-colors uppercase tracking-tight leading-tight">{p.organization}</h3>
            <p className="text-slate-500 text-sm flex items-center gap-2 mb-6">
              <User size={14} className="text-slate-400" /> {p.clientName}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">
                {p.clientType} • {p.timeline}
              </div>
              <div className="flex gap-2">
                <button 
                  className="btn-pill btn-secondary py-2 px-4 text-xs hover:bg-secondary hover:text-white transition-colors" 
                  onClick={() => onView(p)}
                  title="View Proposal"
                >
                  <Eye size={14} />
                </button>
                <button 
                  className="btn-pill py-2 px-4 text-xs border-red-200 hover:bg-red-50 text-red-500 hover:border-red-300 transition-colors" 
                  onClick={() => handleDelete(p.id)}
                  title="Delete Proposal"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
          
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      ))}
    </div>
  );
};

export default History;
