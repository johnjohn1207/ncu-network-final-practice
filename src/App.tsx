import React, { useState } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  ListChecks,
  FileText,
  PenTool,
  Clock,
  Network,
  LucideIcon,
} from 'lucide-react';
import { TabId } from './types/question';
import { usePracticeStore } from './hooks/usePracticeStore';
import { TRUE_FALSE_QUESTIONS } from './data/trueFalseQuestions';
import { MCQ_QUESTIONS } from './data/mcqQuestions';
import { ESSAY_QUESTIONS } from './data/essayQuestions';
import { DIAGRAM_QUESTIONS } from './data/diagramQuestions';
import { Dashboard } from './components/Dashboard';
import { TrueFalsePractice } from './components/TrueFalsePractice';
import { McqPractice } from './components/McqPractice';
import { EssayPractice } from './components/EssayPractice';
import { DiagramStudio } from './components/DiagramStudio';
import { MockExamMode } from './components/MockExamMode';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const store = usePracticeStore();

  const navItems: { id: TabId; label: string; count?: number; icon: LucideIcon }[] = [
    { id: 'dashboard', label: '總覽儀表板', icon: LayoutDashboard },
    { id: 'tf', label: '是非題', count: TRUE_FALSE_QUESTIONS.length, icon: CheckSquare },
    { id: 'mcq', label: '選擇題', count: MCQ_QUESTIONS.length, icon: ListChecks },
    { id: 'essay', label: '問答題', count: ESSAY_QUESTIONS.length, icon: FileText },
    { id: 'diagram', label: '畫圖題', count: DIAGRAM_QUESTIONS.length, icon: PenTool },
    { id: 'mock', label: '模擬考', icon: Clock },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-badge">
              <Network size={20} />
            </div>
            <div>
              <div className="brand-title">企業電腦網路 期末考題庫練習系統</div>
              <div className="brand-sub">中央大學資管所｜95–110 考古題庫 ＋ 115 學年度 Ch06–Ch11 講義</div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="主導覽列">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                  {item.count !== undefined && <span className="nav-count">{item.count}</span>}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard
            state={store.state}
            onNavigate={setActiveTab}
            onExport={store.exportProgressJson}
            onImport={store.importProgressJson}
            onReset={store.resetAllProgress}
          />
        )}
        {activeTab === 'tf' && (
          <TrueFalsePractice
            state={store.state}
            onAnswer={store.setTfAnswer}
            onClear={store.clearTfAnswer}
            onToggleBookmark={store.toggleBookmark}
          />
        )}
        {activeTab === 'mcq' && (
          <McqPractice
            state={store.state}
            onAnswer={store.setMcqAnswer}
            onClear={store.clearMcqAnswer}
            onToggleBookmark={store.toggleBookmark}
          />
        )}
        {activeTab === 'essay' && (
          <EssayPractice
            state={store.state}
            onChangeDraft={store.setEssayDraft}
            onTogglePoint={store.toggleEssayPoint}
            onToggleBookmark={store.toggleBookmark}
          />
        )}
        {activeTab === 'diagram' && (
          <DiagramStudio
            state={store.state}
            onTogglePoint={store.toggleDiagramPoint}
            onSaveDrawing={store.saveDiagramDrawing}
            onToggleBookmark={store.toggleBookmark}
          />
        )}
        {activeTab === 'mock' && (
          <MockExamMode
            onSyncTfAnswer={store.setTfAnswer}
            onSyncMcqAnswer={store.setMcqAnswer}
          />
        )}
      </main>
    </div>
  );
};

export default App;
