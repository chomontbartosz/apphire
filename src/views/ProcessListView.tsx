import type { RecruitmentProcess } from '../models/RecruitmentProcess';
import type { Candidate } from '../models/Candidate';
import { RichProcessCard } from '../components/RichProcessCard';
import { DecisionQueueWidget } from '../components/DecisionQueueWidget';
import { ProcessStatsWidget } from '../components/ProcessStatsWidget';
import { CreateProcessForm } from '../components/CreateProcessForm';
import { QuickTipsWidget } from '../components/QuickTipsWidget';
import { useState } from 'react';

type Props = {
    processes: RecruitmentProcess[];
    candidates: Candidate[];
    onSelect: (process: RecruitmentProcess) => void;
    onCreateProcess: (process: RecruitmentProcess) => void;
    onLoadDemo: () => void;
    isLoadingDemo?: boolean;
};

export function ProcessListView({
    processes,
    candidates,
    onSelect,
    onCreateProcess,
    onLoadDemo,
    isLoadingDemo = false
}: Props) {
    const [showCreateForm, setShowCreateForm] = useState(false);

    // Helper functions
    const getCandidateCount = (processId: string) =>
        candidates.filter(c => c.processId === processId).length;

    const getInterviewsToday = (processId: string) =>
        candidates.filter(c =>
            c.processId === processId &&
            c.nextStepDate &&
            new Date(c.nextStepDate).toDateString() === new Date().toDateString() &&
            (c.stage === 'Interview')
        ).length;

    const getDecisionsReady = (processId: string) =>
        candidates.filter(c =>
            c.processId === processId &&
            (c.stage === 'Offer')
        ).length;

    const getLastActivity = (process: RecruitmentProcess) => {
        const processCandidates = candidates.filter(c => c.processId === process.id);
        if (processCandidates.length === 0) return 'No activity yet';

        const latestCandidate = processCandidates.sort((a, b) =>
            (b.createdAt || 0) - (a.createdAt || 0)
        )[0];

        const daysAgo = Math.floor((Date.now() - (latestCandidate.createdAt || Date.now())) / (86400000));

        if (daysAgo === 0) return 'Today';
        if (daysAgo === 1) return 'Yesterday';
        if (daysAgo < 7) return `${daysAgo} days ago`;
        if (daysAgo < 30) return `${Math.floor(daysAgo / 7)} weeks ago`;
        return `${Math.floor(daysAgo / 30)} months ago`;
    };

    // Filter out candidates with invalid dates
    const validCandidates = candidates.filter(c => {
        if (!c.nextStepDate) return false;
        const date = new Date(c.nextStepDate);
        return !isNaN(date.getTime()) && date.getTime() > 0;
    });

    return (
        <div className="min-h-screen rounded-xl">
            <div className="max-w-full mx-auto px-0 sm:px-0 lg:px-0 py-0">

                <QuickTipsWidget />

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Stats and Deadlines */}
                    <div className="lg:w-1/3 space-y-8">
                        {/* Quick stats Widget */}
                        <ProcessStatsWidget
                            processes={processes}
                            candidates={candidates}
                        />

                        {/* Upcoming deadlines Widget */}
                        <DecisionQueueWidget
                            candidates={validCandidates}
                            processes={processes}
                        />

                        {/* Quick Actions Widget - TO DO */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">⚡ Quick Actions (Available soon)</h3>
                            <div className="space-y-3">
                                <button
                                    onClick={() => {
                                        console.log('View all candidates clicked');
                                    }}
                                    className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition flex items-center gap-3 group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition">
                                        👥
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-800">View all candidates</div>
                                        <div className="text-xs text-gray-500">Browse candidates across all processes</div>
                                    </div>
                                </button>

                                <button
                                    onClick={() => {
                                        console.log('Generate reports clicked');
                                    }}
                                    className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition flex items-center gap-3 group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition">
                                        📈
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-800">Generate reports</div>
                                        <div className="text-xs text-gray-500">Monthly recruitment analytics</div>
                                    </div>
                                </button>

                                <button
                                    onClick={() => {
                                        console.log('Export data clicked');
                                    }}
                                    className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-amber-300 hover:bg-amber-50 transition flex items-center gap-3 group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition">
                                        📤
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-800">Export data</div>
                                        <div className="text-xs text-gray-500">Export candidates to CSV/Excel</div>
                                    </div>
                                </button>

                                <button
                                    onClick={() => setShowCreateForm(true)}
                                    className="w-full text-left px-4 py-3 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 transition flex items-center gap-3 group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                                        +
                                    </div>
                                    <div>
                                        <div className="font-medium text-indigo-800">Create new process</div>
                                        <div className="text-xs text-indigo-600">Start a new recruitment pipeline</div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Cards of active processes */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-800">Your Recruitment Processes</h2>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {processes.length} active {processes.length === 1 ? 'process' : 'processes'} • {candidates.length} total candidates
                                    </p>
                                </div>

                                <button
                                    onClick={() => setShowCreateForm(!showCreateForm)}
                                    className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${showCreateForm
                                        ? 'bg-red-100 text-red-600 hover:bg-red-200'
                                        : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                                        }`}
                                >
                                    {showCreateForm ? (
                                        <>
                                            <span>Cancel</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>+</span>
                                            <span>Add New</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Create New Process - Form appears inside the card when clicked */}
                            {showCreateForm && (
                                <div className="px-6 pt-6 pb-4 border-b border-gray-100 bg-gray-50/50">
                                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create New Recruitment Process</h3>
                                        <CreateProcessForm onCreate={(process) => {
                                            onCreateProcess(process);
                                            setShowCreateForm(false);
                                        }} />
                                    </div>
                                </div>
                            )}

                            {processes.length === 0 ? (
                                <div className="p-12 text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">No recruitment processes yet</h3>
                                    <p className="text-gray-500 mb-6">Get started by creating your first process or explore with demo data</p>

                                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                        <button
                                            onClick={() => setShowCreateForm(true)}
                                            className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition shadow-sm"
                                        >
                                            Create First Process
                                        </button>

                                        <button
                                            onClick={onLoadDemo}
                                            disabled={isLoadingDemo}
                                            className={`px-5 py-2.5 rounded-lg font-medium transition border shadow-sm flex items-center justify-center gap-2 ${isLoadingDemo
                                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
                                                : 'bg-linear-to-r from-blue-50 to-indigo-50 text-indigo-700 hover:from-blue-100 hover:to-indigo-100 border-indigo-200'
                                                }`}
                                        >
                                            {isLoadingDemo ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                                    <span>Loading Demo...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>🚀</span>
                                                    <span>Show Demo Data</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-gray-200">
                                        <p className="text-sm text-gray-500 mb-3">Demo includes:</p>
                                        <div className="flex flex-wrap justify-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">3</div>
                                                <span className="text-sm text-gray-600">Recruitment processes</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">7</div>
                                                <span className="text-sm text-gray-600">Candidates per process</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs">1</div>
                                                <span className="text-sm text-gray-600">Overdue candidate</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs">3</div>
                                                <span className="text-sm text-gray-600">Interviews today</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-6">
                                    <div className="grid grid-cols-1 gap-6">
                                        {processes.map(process => (
                                            <RichProcessCard
                                                key={process.id}
                                                process={process}
                                                candidateCount={getCandidateCount(process.id)}
                                                interviewsToday={getInterviewsToday(process.id)}
                                                decisionsReady={getDecisionsReady(process.id)}
                                                lastActivity={getLastActivity(process)}
                                                onClick={() => onSelect(process)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Empty State Guidance */}
                        {processes.length === 0 && !showCreateForm && (
                            <div className="mt-8 bg-linear-to-r from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                                        🚀
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-indigo-800 mb-2">Ready to start hiring?</h3>
                                        <ul className="space-y-2 text-sm text-indigo-700">
                                            <li className="flex items-start gap-2">
                                                <span className="mt-0.5">•</span>
                                                <span><strong>Define clear requirements</strong> with must-have and nice-to-have skills</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="mt-0.5">•</span>
                                                <span><strong>Set up interview stages</strong> that match your hiring workflow</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="mt-0.5">•</span>
                                                <span><strong>Add candidates systematically</strong> to track their progress</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="mt-0.5">•</span>
                                                <span><strong>Use data-driven decisions</strong> with our rating and scoring system</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}