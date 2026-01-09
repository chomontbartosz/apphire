import type { Candidate } from '../models/Candidate';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';
import { STAGE_STYLES } from '../styles/stages';

interface Props {
    candidates: Candidate[];
    processes: RecruitmentProcess[];
}

export const DecisionQueueWidget = ({ candidates, processes }: Props) => {
    const getProcessName = (processId: string) => {
        const process = processes.find(p => p.id === processId);
        return process?.name || 'Unknown Process';
    };

    const formatDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return 'Invalid date';

            const now = new Date();
            const diffTime = date.getTime() - now.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 0) return 'Today';
            if (diffDays === 1) return 'Tomorrow';
            if (diffDays === -1) return 'Yesterday';
            if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
            return `in ${diffDays} days`;
        } catch {
            return 'Invalid date';
        }
    };

    // Filter only candidates that belong to existing processes AND have a nextStepDate
    const validCandidates = candidates.filter(c => {

        // Check if candidate belongs to an existing process
        const hasValidProcess = processes.some(p => p.id === c.processId);
        if (!hasValidProcess) return false;

        // Check if has nextStepDate
        if (!c.nextStepDate) return false;

        // Check if date is valid
        const date = new Date(c.nextStepDate);
        return !isNaN(date.getTime());
    });

    // Sort by date (nearest first, then past dates)
    const sortedCandidates = [...validCandidates].sort((a, b) => {
        const dateA = new Date(a.nextStepDate!).getTime();
        const dateB = new Date(b.nextStepDate!).getTime();
        return dateA - dateB;
    }).slice(0, 5); // Top 5

    if (validCandidates.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Upcoming Deadlines</h3>
                <p className="text-gray-500 text-sm">No upcoming deadlines scheduled.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800">Upcoming Deadlines</h3>
                <p className="text-gray-500 text-sm mt-1">Nearest interviews and task deadlines</p>
            </div>

            <div className="divide-y divide-gray-100">
                {sortedCandidates.map((candidate) => {
                    const date = new Date(candidate.nextStepDate!);
                    const isPast = date.getTime() < Date.now();
                    const isToday = date.toDateString() === new Date().toDateString();

                    return (
                        <div key={candidate.id} className={`px-6 py-4 hover:bg-gray-50 transition ${isPast ? 'opacity-70' : ''}`}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h4 className="font-medium text-gray-800">{candidate.fullName}</h4>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${STAGE_STYLES[candidate.stage]}`}>
                                            {candidate.stage}
                                        </span>
                                    </div>

                                    <p className="text-sm text-gray-600 mb-2">
                                        {getProcessName(candidate.processId)}
                                        {candidate.nextStep && ` • ${candidate.nextStep}`}
                                    </p>

                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                        </svg>
                                        <span>
                                            {date.toLocaleDateString('en-US', {
                                                weekday: 'short',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                            {candidate.interviewHour && ` at ${candidate.interviewHour}`}
                                        </span>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className={`px-3 py-1 rounded-full text-sm font-medium text-nowrap ${isToday
                                            ? 'bg-amber-100 text-amber-800'
                                            : isPast
                                                ? 'bg-gray-100 text-gray-800'
                                                : 'bg-blue-100 text-blue-800'
                                        }`}>
                                        {formatDate(candidate.nextStepDate!)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {validCandidates.length >= 5 && (
                <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 rounded-b-xl">
                    <p className="text-sm text-gray-600 text-center">
                        Showing 5 of {validCandidates.length} upcoming deadlines
                    </p>
                </div>
            )}
        </div>
    );
};