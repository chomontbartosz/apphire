import type { RecruitmentProcess } from '../models/RecruitmentProcess';

const KEY = 'recruitment_processes';

export const loadProcesses = (): RecruitmentProcess[] | null => {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
};

export const saveProcesses = (processes: RecruitmentProcess[]) => {
    localStorage.setItem(KEY, JSON.stringify(processes));
};