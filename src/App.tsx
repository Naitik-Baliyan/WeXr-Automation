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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerateStart = () => {
    setErrorMessage(null);
    setView('loading');
  };

  const handleGenerateComplete = (data: ProposalData) => {
    saveProposal(data);
    setCurrentProposal(data);
    setErrorMessage(null);
    setView('preview');
  };

  const handleError = (message: string) => {
    setErrorMessage(message);
    setView('generate');
  };

  const resetForm = () => {
    setCurrentProposal(null);
    setErrorMessage(null);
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
            onClick={() => { setErrorMessage(null); setView('generate'); }}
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
        {/* Error Banner */}
        {errorMessage && view === 'generate' && (
          <div 
            className="animate-up"
            style={{
              background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
              border: '1px solid #fca5a5',
              borderRadius: '12px',
              padding: '16px 20px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <span style={{ color: '#dc2626', fontSize: '20px', lineHeight: '1' }}>⚠</span>
            <div style={{ flex: 1 }}>
              <p style={{ color: '#991b1b', fontWeight: 700, fontSize: '0.9rem', margin: '0 0 4px 0' }}>
                Generation Failed
              </p>
              <p style={{ color: '#b91c1c', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
                {errorMessage}
              </p>
            </div>
            <button 
              onClick={() => setErrorMessage(null)}
              style={{ 
                background: 'none', border: 'none', color: '#dc2626', 
                cursor: 'pointer', fontSize: '18px', padding: '0', lineHeight: '1' 
              }}
            >
              ×
            </button>
          </div>
        )}

        {view === 'generate' && (
          <ProposalForm 
            onGenerate={handleGenerateComplete} 
            onStartGenerating={handleGenerateStart}
            onError={handleError}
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
          <div className="output-container relative h-full flex flex-col">
            {/* Main Proposal Display */}
            <ProposalPreview data={currentProposal} onDone={resetForm} />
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
