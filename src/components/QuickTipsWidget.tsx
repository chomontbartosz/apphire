import { useState } from 'react';

interface Tip {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    bgColor: string;
}

const TIPS: Tip[] = [
    {
        id: 'deadlines',
        title: 'Red deadlines',
        description: 'indicate tasks or interviews happening within the next 24 hours',
        icon: '⏰',
        color: 'text-gray-900',
        bgColor: 'bg-white border-gray-300'
    },
    {
        id: 'process-click',
        title: 'Click on any process card',
        description: 'to view and manage candidates within that recruitment pipeline',
        icon: '👆',
        color: 'text-gray-900',
        bgColor: 'bg-white border-gray-300'
    },
    {
        id: 'rating-view',
        title: 'Use the rating view',
        description: 'to compare candidates side by side using our scoring system',
        icon: '⭐',
        color: 'text-gray-900',
        bgColor: 'bg-white border-gray-300'
    },
    {
        id: 'quick-actions',
        title: 'Try Quick Actions',
        description: 'for common tasks like exporting data or generating reports',
        icon: '⚡',
        color: 'text-gray-900',
        bgColor: 'bg-white border-gray-300'
    }
];

export const QuickTipsWidget = () => {
    const [showAllTips, setShowAllTips] = useState(false);
    const [closedTips, setClosedTips] = useState<string[]>([]);

    const visibleTips = showAllTips
        ? TIPS.filter(tip => !closedTips.includes(tip.id))
        : TIPS.filter(tip => !closedTips.includes(tip.id)).slice(0, 2);

    const closeTip = (id: string) => {
        setClosedTips(prev => [...prev, id]);
    };

    if (visibleTips.length === 0) {
        return null;
    }

    return (
        <div className="mb-8 bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">💡 Quick Tips</h3>
                {TIPS.filter(tip => !closedTips.includes(tip.id)).length > 2 && (
                    <button
                        onClick={() => setShowAllTips(!showAllTips)}
                        className="text-sm text-indigo-600 hover:text-indigo-800">
                        {showAllTips ? 'Show less' : `Show all (${TIPS.filter(tip => !closedTips.includes(tip.id)).length})`}
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleTips.map((tip) => (
                    <div
                        key={tip.id}
                        className={`${tip.bgColor} border rounded-xl p-4 relative group transition hover:shadow-sm`}>
                        <button
                            onClick={() => closeTip(tip.id)}
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/80 text-gray-500 hover:text-gray-700 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition">
                            ✕
                        </button>

                        <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg ${tip.bgColor.replace('bg-', 'bg-').replace(' border', '')} flex items-center justify-center text-lg`}>
                                {tip.icon}
                            </div>
                            <div>
                                <h4 className={`font-medium mb-1 ${tip.color}`}>{tip.title}</h4>
                                <p className="text-sm text-gray-600">{tip.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};