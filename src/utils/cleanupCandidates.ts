import type { Candidate } from '../models/Candidate';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';

export function cleanupOrphanedCandidates(
    candidates: Candidate[],
    processes: RecruitmentProcess[]
): Candidate[] {
    const validProcessIds = new Set(processes.map(p => p.id));

    return candidates.filter(candidate =>
        validProcessIds.has(candidate.processId)
    );
}

// We can use this function in App.tsx
// useEffect(() => {
//   const loadedCandidates = loadCandidates() ?? [];
//   const loadedProcesses = loadProcesses() ?? [];
//   
//   const cleanedCandidates = cleanupOrphanedCandidates(loadedCandidates, loadedProcesses);
//   if (cleanedCandidates.length !== loadedCandidates.length) {
//     // Save cleaned data?
//     saveCandidates(cleanedCandidates);
//   }
//   
//   setCandidates(cleanedCandidates);
//   setProcesses(loadedProcesses);
// }, []);