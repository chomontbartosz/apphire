import type { Candidate } from '../models/Candidate';
import { calculateOverallFit } from '../utils/calculateOverallFit';
import { STAGE_STYLES } from '../styles/stages';

export const DecisionReadyView = ({ candidates }: { candidates: Candidate[] }) => (
    <div className="space-y-4">
        {candidates.map(c => (
            <div
                key={c.id}
                className="border border-gray-200 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-800">{c.fullName}</h3>
                        <p className="text-gray-600 text-sm">{c.email}</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-indigo-600">{calculateOverallFit(c)}</div>
                            <div className="text-xs text-gray-500">Overall fit</div>
                        </div>

                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${STAGE_STYLES[c.stage]}`}>
                            {c.stage}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {c.extraPoints && (
                        <div>
                            <h4 className="font-medium text-green-700 mb-1">Extra strengths</h4>
                            <p className="text-gray-700 bg-green-50 p-3 rounded-lg">{c.extraPoints}</p>
                        </div>
                    )}

                    {c.extraConcerns && (
                        <div>
                            <h4 className="font-medium text-red-700 mb-1">Extra concerns</h4>
                            <p className="text-gray-700 bg-red-50 p-3 rounded-lg">{c.extraConcerns}</p>
                        </div>
                    )}

                    {c.comments && (
                        <div className="md:col-span-2">
                            <h4 className="font-medium text-gray-700 mb-1">Comments</h4>
                            <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{c.comments}</p>
                        </div>
                    )}
                </div>

                {c.cvUrl && (
                    <div className="mt-6 pt-4 border-t border-gray-100">
                        <h4 className="font-medium text-gray-700 mb-2">CV Preview</h4>
                        <iframe
                            src={c.cvUrl}
                            className="w-full h-96 rounded-lg border border-gray-200"
                            title={`CV of ${c.fullName}`}
                        />
                    </div>
                )}
            </div>
        ))}
    </div>
);