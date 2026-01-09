import { useEffect, useState } from 'react';

import { ProcessListView } from './views/ProcessListView';
import { EditProcessForm } from './components/EditProcessForm';
import { syncCandidatesWithProcess } from './utils/syncCandidatesWithProcess';

import { RatingView } from './views/RatingView';
import { ScheduleView } from './views/ScheduleView';
import { DecisionReadyView } from './views/DecisionReadyView';
import { AddCandidateForm } from './components/AddCandidateForm';

import { loadProcesses, saveProcesses } from './utils/processStorage';
import { loadCandidates, saveCandidates } from './utils/storage';
import { calculateOverallFit } from './utils/calculateOverallFit';

import type { RecruitmentProcess } from './models/RecruitmentProcess';
import type { Candidate } from './models/Candidate';
import { demoProcesses, generateDemoCandidates } from './utils/demoData';

type ViewMode = 'rating' | 'schedule' | 'decision';

function App() {
  const [processes, setProcesses] = useState<RecruitmentProcess[]>(
    loadProcesses() ?? []
  );

  const [activeProcess, setActiveProcess] =
    useState<RecruitmentProcess | null>(null);
    useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeProcess]);


  const [view, setView] = useState<ViewMode>('rating');
  const [showEditProcess, setShowEditProcess] = useState(false);
  const [showAddCandidate, setShowAddCandidate] = useState(false);

  const tabBase =
    'px-4 py-2 text-sm font-medium transition';

  const tabActive =
    'text-indigo-700 border-b-3 border-bottom';

  const tabInactive =
    'text-gray-400 hover:text-gray-700';

  const filterSelect =
    `h-9 px-3 pr-8 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg
    focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 appearance-none`;


  const [candidates, setCandidates] = useState<Candidate[]>(
    loadCandidates() ?? []
  );

  const [showDeleteProcess, setShowDeleteProcess] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState('');

  // Filter / sort
  const [filterStage, setFilterStage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'createdAt' | 'overall'>('createdAt');

  useEffect(() => saveProcesses(processes), [processes]);
  useEffect(() => saveCandidates(candidates), [candidates]);

  const addProcess = (process: RecruitmentProcess) => {
    setProcesses(prev => [{ ...process, createdAt: Date.now() }, ...prev]);
  };

  const addCandidate = (candidate: Candidate) => {
    setCandidates(prev => [{ ...candidate, createdAt: Date.now() }, ...prev]);
    setShowAddCandidate(false);
  };

  const updateCandidate = (updated: Candidate) => {
    setCandidates(prev =>
      prev.map(c => (c.id === updated.id ? updated : c))
    );
  };

  const updateProcess = (updated: RecruitmentProcess) => {
    setProcesses(prev =>
      prev.map(p => (p.id === updated.id ? updated : p))
    );
    setCandidates(prev =>
      syncCandidatesWithProcess(updated, prev)
    );
    setActiveProcess(updated);
    setShowEditProcess(false);
  };

  const deleteProcess = () => {
    if (!activeProcess) return;

    setProcesses(prev =>
      prev.filter(p => p.id !== activeProcess.id)
    );

    setCandidates(prev =>
      prev.filter(c => c.processId !== activeProcess.id)
    );

    setActiveProcess(null);
    setShowDeleteProcess(false);
    setDeleteConfirm('');
  };

  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  const loadDemoData = () => {
    setIsLoadingDemo(true);

    setTimeout(() => {
      setProcesses(prev => [...prev, ...demoProcesses]);
      const newCandidates: Candidate[] = [];
      demoProcesses.forEach(process => {
        const demoCandidates = generateDemoCandidates(process.id, process.name);
        newCandidates.push(...demoCandidates);
      });

      setCandidates(prev => [...prev, ...newCandidates]);
      setIsLoadingDemo(false); 
    }, 1500);
  };


  if (!activeProcess) {
    return (
      <div className="min-h-screen bg-white px-8 py-6 font-sans w-full rounded-xl">
        <h1 className="text-5xl font-semibold tracking-tight mb-2">AppHire</h1>
        <p className="text-sm text-gray-500">Add candidates, evaluate skills and manage your hiring pipelines easily in one place.</p>
        <hr className="h-px my-10 bg-gray-300 border-0" />

        <ProcessListView
          processes={processes.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))}
          candidates={candidates}
          onSelect={setActiveProcess}
          onCreateProcess={addProcess}
          onLoadDemo={loadDemoData}
          isLoadingDemo={isLoadingDemo}
        />
      </div>
    );
  }

  let processCandidates = candidates
    .filter(c => c.processId === activeProcess.id)
    .filter(c => filterStage === 'All' || c.stage === filterStage);

  if (sortBy === 'overall') {
    processCandidates = processCandidates.sort(
      (a, b) => calculateOverallFit(b) - calculateOverallFit(a)
    );
  } else {
    processCandidates = processCandidates.sort(
      (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0)
    );
  }

  return (
    <div className="min-h-screen bg-white px-8 py-6 font-sans w-full rounded-xl">
      <h1 className="text-3xl font-semibold tracking-tight mb-1">{activeProcess.name}</h1>

      <button onClick={() => setActiveProcess(null)} className="text-gray-400 mb-8">← Back to processes</button>

      <div className="flex gap-2 mb-4">

        {/* Add Candidate Button */}
        {(!showEditProcess && !showDeleteProcess) && (
          <button
            className={`px-4 py-2 rounded shadow transition ${showAddCandidate
              ? 'bg-red-100 text-red-600 hover:bg-red-700 hover:text-white'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            onClick={() => setShowAddCandidate(prev => !prev)}
          >
            {showAddCandidate ? 'Cancel Add Candidate' : 'Add New Candidate'}
          </button>
        )}

        {/* Edit Process Button */}
        {(!showAddCandidate && !showDeleteProcess) && (
          <button
            className={`px-4 py-2 rounded shadow transition ${showEditProcess
              ? 'bg-red-100 text-red-600 hover:bg-red-700 hover:text-white'
              : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
              }`}
            onClick={() => setShowEditProcess(prev => !prev)}
          >
            {showEditProcess ? 'Cancel Edit' : 'Edit Process'}
          </button>
        )}

        {/* Delete Process Button */}
        {(!showAddCandidate && !showEditProcess) && (
          <button
            className={`px-4 py-2 rounded shadow transition ${showDeleteProcess
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-red-100 text-red-600 hover:bg-red-200'
              }`}
            onClick={() => setShowDeleteProcess(prev => !prev)}
          >
            {showDeleteProcess ? 'Cancel delete' : 'Delete process'}
          </button>
        )}
      </div>

      {showEditProcess && <EditProcessForm process={activeProcess} onSave={updateProcess} />}
      {showAddCandidate && <AddCandidateForm process={activeProcess} onAdd={addCandidate} />}

      {showDeleteProcess && (
        <div className="mt-4 p-4 border border-red-200 rounded-lg bg-red-50 max-w-md">
          <p className="text-sm text-red-700 mb-2">
            This action is irreversible.
            Type <strong>delete</strong> to permanently remove this process and all its candidates.
          </p>

          <input
            value={deleteConfirm}
            onChange={e => setDeleteConfirm(e.target.value)}
            placeholder="Type 'delete' to confirm"
            className="w-full px-3 py-2 mb-3 rounded-lg border border-red-300
        text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <button
            disabled={deleteConfirm !== 'delete'}
            onClick={deleteProcess}
            className={`px-4 py-2 rounded text-white transition ${deleteConfirm === 'delete'
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-red-300 cursor-not-allowed'
              }`}
          >
            Permanently delete process
          </button>
        </div>
      )}


      <div className="flex justify-between items-center">
        <div className="my-4 flex gap-2 items-center">
          <span className="font-medium text-gray-700 mr-6">Current dashboard view:</span>
          <button onClick={() => setView('rating')} className={`${tabBase} ${view === 'rating' ? tabActive : tabInactive}`}>Rating</button>
          <button onClick={() => setView('schedule')} className={`${tabBase} ${view === 'schedule' ? tabActive : tabInactive}`}>Schedule</button>
          <button onClick={() => setView('decision')} className={`${tabBase} ${view === 'decision' ? tabActive : tabInactive}`}>Decision</button>
        </div>

        {/* Filter & Sort */}
        {(view === 'rating' || view === 'schedule' || view === 'decision') && (
          <div className="flex items-center gap-4 mb-4">

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Stage</span>
              <div className="relative">
                <select
                  value={filterStage}
                  onChange={e => setFilterStage(e.target.value)}
                  className={filterSelect}
                >
                  <option value="All">All</option>
                  <option value="Applied">Applied</option>
                  <option value="Screening">Screening</option>
                  <option value="Interview">Interview</option>
                  <option value="Task">Task</option>
                  <option value="Offer">Offer</option>
                  <option value="Hired">Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                  ▼
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Sort</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className={filterSelect}
                >
                  <option value="createdAt">Date added</option>
                  <option value="overall">Overall score</option>
                </select>

                <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                  ▼
                </span>
              </div>
            </div>
          </div>
        )}
      </div>


      {view === 'rating' && (
        <RatingView
          process={activeProcess}
          candidates={processCandidates}
          onCandidateChange={updateCandidate}
        />
      )}

      {view === 'schedule' && (
        <ScheduleView
          candidates={processCandidates}
          onCandidateChange={updateCandidate}
        />
      )}

      {view === 'decision' && <DecisionReadyView candidates={processCandidates} />}
    </div>
  );
}

export default App;