import React, { useState } from 'react';
import { ProposalData, WEXR_SERVICES } from '../types';
import { generateProposalContent } from '../utils/proposalGenerator';

interface Props {
  onGenerate: (data: ProposalData) => void;
  onStartGenerating: () => void;
}

const ProposalForm: React.FC<Props> = ({ onGenerate, onStartGenerating }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    organization: '',
    clientType: 'Corporate',
    service: WEXR_SERVICES[0],
    goals: '',
    timeline: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onStartGenerating();
    
    try {
      const response = await fetch('http://localhost:8000/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('AI generation failed');
      }

      const aiContent = await response.json();
      
      const proposal: ProposalData = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        clientType: formData.clientType as any,
        createdAt: new Date().toISOString(),
        content: aiContent,
      };
      
      onGenerate(proposal);
    } catch (error) {
      console.error('Error in AI generation:', error);
      
      // Fallback to local template if backend is not available
      const fallbackContent = generateProposalContent(formData as any);
      const proposal: ProposalData = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        clientType: formData.clientType as any,
        createdAt: new Date().toISOString(),
        content: fallbackContent,
      };
      onGenerate(proposal);
    }
  };

  const isFormValid = formData.clientName && formData.organization && formData.goals && formData.timeline;

  return (
    <form onSubmit={handleSubmit} className="animate-up">
      <div className="input-group">
        <label className="section-label">Recipient Name & Role</label>
        <input 
          type="text" 
          className="input-field" 
          required 
          placeholder="e.g. John Doe, Director of Innovation"
          value={formData.clientName}
          onChange={(e) => setFormData({...formData, clientName: e.target.value})}
        />
      </div>

      <div className="input-group">
        <label className="section-label">Organization Name</label>
        <input 
          type="text" 
          className="input-field" 
          required 
          placeholder="e.g. Future Tech Corp"
          value={formData.organization}
          onChange={(e) => setFormData({...formData, organization: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="input-group">
          <label className="section-label">Client Type</label>
          <select 
            className="input-field"
            value={formData.clientType}
            onChange={(e) => setFormData({...formData, clientType: e.target.value})}
          >
            <option>College</option>
            <option>Corporate</option>
            <option>Government</option>
            <option>Startup</option>
            <option>Other</option>
          </select>
        </div>

        <div className="input-group">
          <label className="section-label">WeXR Service Area</label>
          <select 
            className="input-field"
            value={formData.service}
            onChange={(e) => setFormData({...formData, service: e.target.value})}
          >
            {WEXR_SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="input-group">
        <label className="section-label">Project Objectives & Vision</label>
        <textarea 
          className="input-field" 
          style={{ minHeight: '120px', resize: 'vertical' }}
          required 
          placeholder="Describe the key transformation and goals of this project..."
          value={formData.goals}
          onChange={(e) => setFormData({...formData, goals: e.target.value})}
        ></textarea>
      </div>

      <div className="input-group">
        <label className="section-label">Proposed Timeline</label>
        <input 
          type="text" 
          className="input-field" 
          required 
          placeholder="e.g. 12 Weeks / Q4 2026"
          value={formData.timeline}
          onChange={(e) => setFormData({...formData, timeline: e.target.value})}
        />
      </div>

      <div className="mt-8">
        <button type="submit" className="btn-primary" disabled={!isFormValid}>
          Generate Proposal
        </button>
      </div>
    </form>
  );
};

export default ProposalForm;
