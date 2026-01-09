# 📊 APPHIRE - Recruitment Dashboard

Centralized dashboard for managing multiple recruitment processes simultaneously.

## 🚀 Features
- Unified Multi-Process Dashboard - All active recruitments in one view
- Dynamic Candidate Scorecards - Custom rating system with auto-scoring
- Visual Pipeline Management - Drag-and-drop recruitment stages
- Smart Scheduling View - Consolidated calendar for all interviews
- Decision-Ready Workspace - Filtered view for final candidates
- Advanced Filtering & Ranking - Sort by score, status, and custom criteria

## 🛠️ Tech Stack
- React 19+
- Typescript 5.9
- Tailwind CSS v4
- Vite 7
- Browser API
```
recruiter-board
├─ README.md
├─ eslint.config.js
├─ index.html
├─ package-lock.json
├─ package.json
├─ public
│  └─ vite.svg
├─ src
│  ├─ App.tsx
│  ├─ components
│  │  ├─ AddCandidateForm.tsx
│  │  ├─ CVUpload.tsx
│  │  ├─ CreateProcessForm.tsx
│  │  ├─ DecisionQueueWidget.tsx
│  │  ├─ EditProcessForm.tsx
│  │  ├─ ProcessStatsWidget.tsx
│  │  ├─ QuickTipsWidget.tsx
│  │  ├─ RichProcessCard.tsx
│  │  └─ SkillRatingDots.tsx
│  ├─ index.css
│  ├─ main.tsx
│  ├─ models
│  │  ├─ Candidate.ts
│  │  ├─ RecruitmentProcess.ts
│  │  └─ RecruitmentStage.ts
│  ├─ styles
│  │  ├─ forms.ts
│  │  ├─ shared.ts
│  │  └─ stages.ts
│  ├─ utils
│  │  ├─ calculateOverallFit.ts
│  │  ├─ cleanupCandidates.ts
│  │  ├─ processStorage.ts
│  │  ├─ storage.ts
│  │  └─ syncCandidatesWithProcess.ts
│  └─ views
│     ├─ DecisionReadyView.tsx
│     ├─ ProcessListView.tsx
│     ├─ RatingView.tsx
│     └─ ScheduleView.tsx
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts

```