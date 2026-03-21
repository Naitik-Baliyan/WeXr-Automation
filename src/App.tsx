import React, { useState } from 'react';
import { ProposalData } from './types';
import ProposalForm from './components/ProposalForm';
import ProposalPreview from './components/ProposalPreview';
import History from './components/History';
import { saveProposal, deleteProposal } from './utils/storage';
import { History as HistoryIcon, Plus } from 'lucide-react';

const ASSETS = {
  LOGO: '/logo.jpg',
};

const App: React.FC = () => {
  const [view, setView] = useState<'generate' | 'loading' | 'preview' | 'history'>('generate');
  const [currentProposal, setCurrentProposal] = useState<ProposalData | null>(null);

  const handleGenerateStart = () => {
    setView('loading');
  };

  const handleGenerateComplete = (data: ProposalData) => {
    saveProposal(data);
    setCurrentProposal(data);
    setView('preview');
  };

  const resetForm = () => {
    setCurrentProposal(null);
    setView('generate');
  };

  const viewDetails = (proposal: ProposalData) => {
    setCurrentProposal(proposal);
    setView('preview');
  };

  return (
    <div className="app-container">
      {/* Header WITH LOGO */}
      <header className="app-header">
        <div className="logo-container">
          <img 
            src={ASSETS.LOGO} 
            alt="WeXR" 
            className="logo"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=W&background=6366f1&color=fff';
            }}
          />
        </div>
        <h1 className="app-title">AI Proposal Generator</h1>
        <p className="app-subtitle">Generate professional client proposals in seconds</p>
        
        <div className="flex justify-center mt-6 gap-4">
          <button 
            className={`btn-secondary ${view === 'generate' ? 'bg-slate-100' : ''}`}
            style={{ width: 'auto', padding: '0.5rem 1rem' }}
            onClick={() => setView('generate')}
          >
            <Plus size={16} /> New Proposal
          </button>
          <button 
            className={`btn-secondary ${view === 'history' ? 'bg-slate-100' : ''}`}
            style={{ width: 'auto', padding: '0.5rem 1rem' }}
            onClick={() => setView('history')}
          >
            <HistoryIcon size={16} /> Archives
          </button>
        </div>
      </header>

      <main className="premium-card">
        {view === 'generate' && (
          <ProposalForm 
            onGenerate={handleGenerateComplete} 
            onStartGenerating={handleGenerateStart}
          />
        )}

        {view === 'loading' && (
          <div className="loading-overlay">
            <div className="spinner"></div>
            <p className="loading-text">Generating Proposal...</p>
            <p className="text-muted mt-4">Analyzing requirements and crafting the perfect pitch</p>
          </div>
        )}

        {view === 'preview' && currentProposal && (
          <div className="output-container">
            <div className="scroll-container">
               <ProposalPreview data={currentProposal} />
            </div>
            <button className="btn-secondary" onClick={resetForm}>
              Create Another Proposal
            </button>
          </div>
        )}

        {view === 'history' && (
          <div className="animate-up">
            <h2 className="section-label mb-6">Recent Proposals</h2>
            <History onView={viewDetails} onDelete={deleteProposal} />
          </div>
        )}
      </main>

      <footer className="text-center mt-4 pb-8">
        <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
          &copy; 2026 WeXR Immersive Technology. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
