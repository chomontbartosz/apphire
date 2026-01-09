import type { Candidate } from '../models/Candidate';

const KEY = 'lean-recruitment-candidates';

export const loadCandidates = (): Candidate[] | null => {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
};

export const saveCandidates = (candidates: Candidate[]) => {
    localStorage.setItem(KEY, JSON.stringify(candidates));
};