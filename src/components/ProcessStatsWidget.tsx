interface Props {
    processes: { id: string; name: string; createdAt?: number }[];
    candidates: {
        id: string;
        createdAt?: number;
        processId: string;
        nextStepDate?: string;
        stage: string;
    }[];
}

export const ProcessStatsWidget = ({ processes, candidates }: Props) => {
    const activeProcesses = processes.length;

    const candidatesThisMonth = candidates.filter(c =>
        c.stage !== ('Rejected')
    ).length;

    const avgRecruitmentTime = processes.length > 0
        ? Math.round(
            processes.reduce((acc, p) => {
                const created = p.createdAt || Date.now();
                const days = (Date.now() - created) / (1000 * 60 * 60 * 24);
                return acc + days;
            }, 0) / processes.length
        )
        : 0;

    const stats = [
        { label: 'Total Active Processes', value: activeProcesses, color: 'bg-indigo-200 text-indigo-700' },
        { label: 'Total Active Candidates', value: candidatesThisMonth, color: 'bg-indigo-100 text-indigo-600' },
        { label: 'Avg. Process Duration (days)', value: avgRecruitmentTime, color: 'bg-indigo-50 text-indigo-500' },
    ];

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recruitment Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                        <div className={`text-2xl font-bold mb-1 px-4 py-2 rounded-lg ${stat.color}`}>
                            {stat.value}
                        </div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">

                <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600 font-bold">Interviews Scheduled for Today</span>
                    <span className="font-semibold text-gray-800">
                        {candidates.filter(c =>
                            c.nextStepDate &&
                            new Date(c.nextStepDate).toDateString() === new Date().toDateString() &&
                            c.stage == ('Interview')
                        ).length}
                    </span>
                </div>

                <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Interviews To Schedule</span>
                    <span className="font-semibold text-gray-800">
                        {candidates.filter(c =>
                            c.stage == ('Set up Interview')
                        ).length}
                    </span>
                </div>

                <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Actions After Interviews Needed</span>
                    <span className="font-semibold text-gray-800">
                        {candidates.filter(c =>
                            c.stage == ('After Interview')
                        ).length}
                    </span>
                </div>

                <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Recruitment Tasks In Progress</span>
                    <span className="font-semibold text-gray-800">
                        {candidates.filter(c =>
                            c.stage == ('Task')
                        ).length}
                    </span>
                </div>

                <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Ready For Decisions</span>
                    <span className="font-semibold text-gray-800">
                        {candidates.filter(c =>
                            c.stage == ('Offer')
                        ).length}
                    </span>
                </div>

            </div>
        </div>
    );
};