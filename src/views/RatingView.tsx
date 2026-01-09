import type { Candidate } from '../models/Candidate';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';
import { calculateOverallFit } from '../utils/calculateOverallFit';
import { SkillRatingDots } from '../components/SkillRatingDots';
import { tableInput } from '../styles/forms';

type Props = {
  process: RecruitmentProcess;
  candidates: Candidate[];
  onCandidateChange: (c: Candidate) => void;
};

export function RatingView({
  process,
  candidates,
  onCandidateChange,
}: Props) {
  const updateRating = (
    c: Candidate,
    type: 'mustHave' | 'niceToHave',
    index: number,
    value: number
  ) => {
    onCandidateChange({
      ...c,
      ratings: {
        ...c.ratings,
        [type]: c.ratings[type].map((v, i) =>
          i === index ? value : v
        ),
      },
    });
  };

  const updateField = <K extends keyof Candidate>(
    c: Candidate,
    field: K,
    value: Candidate[K]
  ) => {
    onCandidateChange({ ...c, [field]: value });
  };

  return (
    <div className="w-full overflow-x-auto shadow-sm rounded-xl">
      <table cellPadding={6} className="min-w-max table-auto text-left border-collapse bg-white rounded-xl overflow-hidden">
        <thead className="sticky top-0 z-10 bg-gray-100 backdrop-blur text-xs uppercase tracking-wide text-gray-600">
          <tr>
            <th rowSpan={2} className="px-3 py-2">Name</th>
            <th colSpan={process.mustHaveSkills.length} className="px-3 py-2 bg-gray-200">Must-have</th>
            <th colSpan={process.niceToHaveSkills.length} className="px-3 py-2 bg-gray-200/50">Nice-to-have</th>
            <th rowSpan={2} className="px-3 py-2">Overall</th>
            <th rowSpan={2} className="px-3 py-2">Manual</th>
            <th rowSpan={2} className="px-3 py-2">Extra strenghts</th>
            <th rowSpan={2} className="px-3 py-2">Extra concerns</th>
            <th rowSpan={2} className="px-3 py-2">Comments</th>
          </tr>
          <tr>
            {process.mustHaveSkills.map(s => <th key={s}>{s}</th>)}
            {process.niceToHaveSkills.map(s => <th key={s}>{s}</th>)}
          </tr>
        </thead>

        <tbody>
          {candidates.map(c => (
            <tr key={c.id} className="hover:bg-gray-50 transition">
              <td className="px-3 py-2">{c.fullName}</td>

              {c.ratings.mustHave.map((v, i) => (
                <td key={`m-${i}`} className="px-3 py-2">
                  <SkillRatingDots
                    value={v}
                    onChange={val =>
                      updateRating(c, 'mustHave', i, val)
                    }
                  />
                </td>
              ))}

              {c.ratings.niceToHave.map((v, i) => (
                <td key={`n-${i}`} className="px-3 py-2">
                  <SkillRatingDots
                    value={v}
                    onChange={val =>
                      updateRating(c, 'niceToHave', i, val)
                    }
                  />
                </td>
              ))}

              <td className="px-3 py-2">{calculateOverallFit(c)}</td>

              <td className="px-3 py-2">
                <input
                  type="number"
                  min={0}
                  max={100}
                  className={tableInput}
                  value={c.manualOverride ?? ''}
                  onChange={e =>
                    updateField(
                      c,
                      'manualOverride',
                      e.target.value === '' ? null : Number(e.target.value)
                    )
                  }
                />
              </td>

              <td className="px-3 py-2">
                <input
                  value={c.extraPoints ?? ''}
                  className={tableInput}
                  onChange={e =>
                    updateField(c, 'extraPoints', e.target.value)
                  }
                />
              </td>

              <td className="px-3 py-2">
                <input
                  value={c.extraConcerns ?? ''}
                  className={tableInput}
                  onChange={e =>
                    updateField(c, 'extraConcerns', e.target.value)
                  }
                />
              </td>

              <td className="px-3 py-2">
                <input
                  value={c.comments ?? ''}
                  className={tableInput}
                  onChange={e =>
                    updateField(c, 'comments', e.target.value)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}