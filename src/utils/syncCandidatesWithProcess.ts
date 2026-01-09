import type { Candidate } from '../models/Candidate';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';

export function syncCandidatesWithProcess(
    process: RecruitmentProcess,
    candidates: Candidate[]
): Candidate[] {
    return candidates.map(c => {
        if (c.processId !== process.id) return c;

        const sync = (arr: number[], targetLen: number) => {
            if (arr.length === targetLen) return arr;
            if (arr.length < targetLen)
                return [...arr, ...Array(targetLen - arr.length).fill(1)];
            return arr.slice(0, targetLen);
        };

        return {
            ...c,
            ratings: {
                mustHave: sync(c.ratings.mustHave, process.mustHaveSkills.length),
                niceToHave: sync(c.ratings.niceToHave, process.niceToHaveSkills.length),
            },
        };
    });
}