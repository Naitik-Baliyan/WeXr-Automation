import { ProposalData } from '../types';

const STORAGE_KEY = 'wexr_proposals';

export const saveProposal = (proposal: ProposalData) => {
  const proposals = getProposals();
  proposals.unshift(proposal);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
};

export const getProposals = (): ProposalData[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const deleteProposal = (id: string) => {
  const proposals = getProposals().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
};
