import React, { useRef } from 'react';
import {
  CheckSquare,
  ListChecks,
  FileText,
  PenTool,
  Clock,
  Download,
  Upload,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import {
  CHAPTER_META,
  ChapterId,
  PracticeState,
  TabId,
} from '../types/question';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalseQuestions';
import { MCQ_QUESTIONS } from '../data/mcqQuestions';
import { ESSAY_QUESTIONS } from '../data/essayQuestions';
import { DIAGRAM_QUESTIONS } from '../data/diagramQuestions';

interface Props {
  state: PracticeState;
  onNavigate: (tab: TabId) => void;
  onExport: () => string;
  onImport: (json: string) => boolean;
  onReset: () => void;
}

const CHAPTER_ORDER: ChapterId[] = ['Ch06', 'Ch07', 'Ch08', 'Ch09', 'Ch10', 'Ch11', 'Other'];

export const Dashboard: React.FC<Props> = ({
  state,
  onNavigate,
  onExport,
  onImport,
  onReset,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tfAnswered = Object.keys(state.tfAnswers).length;
  const tfCorrect = TRUE_FALSE_QUESTIONS.filter(
    (q) => state.tfAnswers[q.id] === q.answer
  ).length;
  const tfWrong = tfAnswered - tfCorrect;

  const mcqAnswered = Object.keys(state.mcqAnswers).length;
  const mcqCorrect = MCQ_QUESTIONS.filter(
    (q) => state.mcqAnswers[q.id] === q.answerIndex
  ).length;
  const mcqWrong = mcqAnswered - mcqCorrect;

  const essayPracticed = ESSAY_QUESTIONS.filter(
    (q) =>
      (state.essayDrafts[q.id]?.trim().length ?? 0) > 0 ||
      (state.essayCheckedPoints[q.id]?.length ?? 0) > 0
  ).length;

  const diagramPracticed = DIAGRAM_QUESTIONS.filter(
    (q) =>
      Boolean(state.diagramDrawings[q.id]) ||
      (state.diagramCheckedPoints[q.id]?.length ?? 0) > 0
  ).length;

  const handleDownloadJson = () => {
    const content = onExport();
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `企網期末練習進度_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImport(String(reader.result ?? ''));
      if (!ok) {
        alert('匯入失敗：JSON 檔案格式不正確。');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('確定要清除所有答題紀錄、錯題本、草稿與畫布紀錄嗎？此動作無法復原。')) {
      onReset();
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">企業電腦網路期末考 練習儀表板</h1>
          <p className="section-desc">
            整合 95 至 110 學年度歷屆期末考古題與 115 學年度 7 份講義（Ch06 至 Ch11 及 Subnet/IPv6 補充教材），共收錄 165 題。
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn btn-accent" onClick={() => onNavigate('mock')}>
            <Clock size={16} /> 開始 120 分鐘計時模擬考
          </button>
          <button className="btn" onClick={handleDownloadJson}>
            <Download size={15} /> 匯出進度
          </button>
          <button className="btn" onClick={() => fileInputRef.current?.click()}>
            <Upload size={15} /> 匯入進度
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
          <button className="btn btn-danger" onClick={handleReset}>
            <RotateCcw size={15} /> 重置紀錄
          </button>
        </div>
      </div>

      {/* 4 Type Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card" onClick={() => onNavigate('tf')}>
          <div className="stat-label">
            <span>是非題庫（考古＋講義）</span>
            <CheckSquare size={18} color="#1b3a63" />
          </div>
          <div className="stat-value">
            {tfAnswered} / {TRUE_FALSE_QUESTIONS.length}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${(tfAnswered / TRUE_FALSE_QUESTIONS.length) * 100}%` }}
            />
          </div>
          <div className="stat-sub">
            答對 {tfCorrect} 題｜錯題 {tfWrong} 題（正確率{' '}
            {tfAnswered > 0 ? Math.round((tfCorrect / tfAnswered) * 100) : 0}%）
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('mcq')}>
          <div className="stat-label">
            <span>選擇題庫（計算＋講義）</span>
            <ListChecks size={18} color="#1b3a63" />
          </div>
          <div className="stat-value">
            {mcqAnswered} / {MCQ_QUESTIONS.length}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${(mcqAnswered / MCQ_QUESTIONS.length) * 100}%` }}
            />
          </div>
          <div className="stat-sub">
            答對 {mcqCorrect} 題｜錯題 {mcqWrong} 題（正確率{' '}
            {mcqAnswered > 0 ? Math.round((mcqCorrect / mcqAnswered) * 100) : 0}%）
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('essay')}>
          <div className="stat-label">
            <span>問答題（純歷屆考古）</span>
            <FileText size={18} color="#0f766e" />
          </div>
          <div className="stat-value">
            {essayPracticed} / {ESSAY_QUESTIONS.length}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill success"
              style={{ width: `${(essayPracticed / ESSAY_QUESTIONS.length) * 100}%` }}
            />
          </div>
          <div className="stat-sub">
            已演練或自評 {essayPracticed} 題｜含 Router 100% 必考題
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('diagram')}>
          <div className="stat-label">
            <span>畫圖題（純歷屆考古）</span>
            <PenTool size={18} color="#0f766e" />
          </div>
          <div className="stat-value">
            {diagramPracticed} / {DIAGRAM_QUESTIONS.length}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill success"
              style={{ width: `${(diagramPracticed / DIAGRAM_QUESTIONS.length) * 100}%` }}
            />
          </div>
          <div className="stat-sub">
            含互動手繪白板與 9 張標準向量圖解對照
          </div>
        </div>
      </div>

      {/* Wrong Alert */}
      {(tfWrong > 0 || mcqWrong > 0) && (
        <div className="trap-banner" style={{ marginBottom: '18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={18} />
            <span>
              目前累計錯題：是非題 <strong>{tfWrong}</strong> 題、選擇題 <strong>{mcqWrong}</strong> 題。可至對應頁籤切換「只看錯題」集中消除盲點。
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {tfWrong > 0 && (
              <button className="btn btn-sm" onClick={() => onNavigate('tf')}>
                前往複習是非錯題
              </button>
            )}
            {mcqWrong > 0 && (
              <button className="btn btn-sm" onClick={() => onNavigate('mcq')}>
                前往複習選擇錯題
              </button>
            )}
          </div>
        </div>
      )}

      {/* Chapter Mastery Breakdown */}
      <div className="card">
        <div className="section-header" style={{ marginBottom: '14px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>各章節題庫分布與客觀題熟練度</h2>
            <p className="section-desc">
              統計涵蓋是非題（81 題）與選擇題（60 題）之即時作答正確率，並標註對應歷屆問答與畫圖題數。
            </p>
          </div>
        </div>

        <div className="chapter-grid">
          {CHAPTER_ORDER.map((ch) => {
            const meta = CHAPTER_META[ch];
            const tfList = TRUE_FALSE_QUESTIONS.filter((q) => q.chapter === ch);
            const mcqList = MCQ_QUESTIONS.filter((q) => q.chapter === ch);
            const essayCount = ESSAY_QUESTIONS.filter((q) => q.chapter === ch).length;
            const diagCount = DIAGRAM_QUESTIONS.filter((q) => q.chapter === ch).length;

            const totalObj = tfList.length + mcqList.length;
            const answeredObj =
              tfList.filter((q) => state.tfAnswers[q.id] !== undefined).length +
              mcqList.filter((q) => state.mcqAnswers[q.id] !== undefined).length;
            const correctObj =
              tfList.filter((q) => state.tfAnswers[q.id] === q.answer).length +
              mcqList.filter((q) => state.mcqAnswers[q.id] === q.answerIndex).length;
            const pct = totalObj > 0 ? Math.round((correctObj / totalObj) * 100) : 0;

            return (
              <div className="chapter-item" key={ch}>
                <div className="chapter-item-top">
                  <span className="chapter-item-title">{meta.label}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1b3a63' }}>
                    {correctObj}/{totalObj} ({pct}%)
                  </span>
                </div>
                <div className="chapter-item-sub">{meta.shortTitle}</div>
                <div className="progress-track" style={{ marginBottom: '8px' }}>
                  <div className="progress-fill success" style={{ width: `${pct}%` }} />
                </div>
                <div style={{ fontSize: '0.78rem', color: '#526074', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                  <span>是非 {tfList.length}｜選擇 {mcqList.length}｜已答 {answeredObj}</span>
                  <span>問答 {essayCount}｜畫圖 {diagCount}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
