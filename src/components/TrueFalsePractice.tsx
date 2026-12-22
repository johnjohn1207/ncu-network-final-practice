import React, { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import {
  CHAPTER_META,
  ChapterId,
  PracticeState,
  QuestionSource,
} from '../types/question';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalseQuestions';

interface Props {
  state: PracticeState;
  onAnswer: (id: string, value: boolean) => void;
  onClear: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

type StatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';

export const TrueFalsePractice: React.FC<Props> = ({
  state,
  onAnswer,
  onClear,
  onToggleBookmark,
}) => {
  const [chapter, setChapter] = useState<ChapterId | 'ALL'>('ALL');
  const [source, setSource] = useState<QuestionSource | 'ALL'>('ALL');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [currentIdx, setCurrentIdx] = useState(0);

  const filtered = useMemo(() => {
    return TRUE_FALSE_QUESTIONS.filter((q) => {
      if (chapter !== 'ALL' && q.chapter !== chapter) return false;
      if (source !== 'ALL' && q.source !== source) return false;
      const ans = state.tfAnswers[q.id];
      if (status === 'unanswered' && ans !== undefined) return false;
      if (status === 'wrong' && (ans === undefined || ans === q.answer)) return false;
      if (status === 'bookmarked' && !state.bookmarks[q.id]) return false;
      return true;
    });
  }, [chapter, source, status, state.tfAnswers, state.bookmarks]);

  useEffect(() => {
    setCurrentIdx(0);
  }, [chapter, source, status]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filtered.length - 1));
  const currentQ = filtered[safeIdx];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentQ) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'o' || e.key === 'O') {
        onAnswer(currentQ.id, true);
      } else if (e.key === 'x' || e.key === 'X') {
        onAnswer(currentQ.id, false);
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx((prev) => Math.min(filtered.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQ, filtered.length, onAnswer]);

  const answeredInFiltered = filtered.filter((q) => state.tfAnswers[q.id] !== undefined).length;
  const correctInFiltered = filtered.filter((q) => state.tfAnswers[q.id] === q.answer).length;

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">是非題題庫（True / False）</h1>
          <p className="section-desc">
            完整收錄 106 上（35 題）與 110 上考古是非題，並依 115 學年度 7 份講義延伸命題，共 81 題。支援鍵盤快捷鍵：O（正確）、X（錯誤）、左右方向鍵切題。
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <label className="filter-group">
          章節：
          <select
            className="filter-select"
            value={chapter}
            onChange={(e) => setChapter(e.target.value as ChapterId | 'ALL')}
          >
            <option value="ALL">全部章節</option>
            {(Object.keys(CHAPTER_META) as ChapterId[]).map((ch) => (
              <option key={ch} value={ch}>
                {CHAPTER_META[ch].label}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-group">
          來源：
          <select
            className="filter-select"
            value={source}
            onChange={(e) => setSource(e.target.value as QuestionSource | 'ALL')}
          >
            <option value="ALL">全部來源</option>
            <option value="past_high_freq">跨年度高頻考古</option>
            <option value="past_exam">歷屆考古原題</option>
            <option value="slide_new">115 講義新增延伸</option>
          </select>
        </label>

        <label className="filter-group">
          狀態：
          <select
            className="filter-select"
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusFilter)}
          >
            <option value="all">全部題目</option>
            <option value="unanswered">僅看未作答</option>
            <option value="wrong">僅看錯題</option>
            <option value="bookmarked">僅看星號收藏</option>
          </select>
        </label>

        <div className="filter-stats">
          篩選 {filtered.length} 題｜已答 {answeredInFiltered}｜答對 {correctInFiltered}
        </div>
      </div>

      {filtered.length === 0 || !currentQ ? (
        <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }}>
          <p style={{ margin: 0, color: '#526074' }}>目前篩選條件下沒有符合的題目，請切換篩選器。</p>
        </div>
      ) : (
        <div className="practice-layout">
          {/* Navigator */}
          <div className="navigator-card">
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1b3a63' }}>
              題號快速導覽（{safeIdx + 1} / {filtered.length}）
            </div>
            <div className="nav-grid">
              {filtered.map((q, idx) => {
                const ans = state.tfAnswers[q.id];
                let cls = 'q-dot';
                if (idx === safeIdx) cls += ' current';
                if (ans !== undefined) cls += ans === q.answer ? ' correct' : ' wrong';
                if (state.bookmarks[q.id]) cls += ' bookmarked';
                return (
                  <button
                    key={q.id}
                    className={cls}
                    onClick={() => setCurrentIdx(idx)}
                    title={q.id}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Card */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div className="badge-row">
                <span className="tag tag-chapter">{CHAPTER_META[currentQ.chapter].label}</span>
                {currentQ.source === 'past_high_freq' && (
                  <span className="tag tag-high">跨年度高頻考古</span>
                )}
                {currentQ.source === 'past_exam' && (
                  <span className="tag tag-past">歷屆考古原題</span>
                )}
                {currentQ.source === 'slide_new' && (
                  <span className="tag tag-new">115 講義新增</span>
                )}
                {currentQ.examRefs && <span className="tag tag-ref">{currentQ.examRefs}</span>}
                <span className="tag tag-ref">{currentQ.slideRef}</span>
              </div>

              <button
                className={`btn btn-sm ${state.bookmarks[currentQ.id] ? 'btn-primary' : ''}`}
                onClick={() => onToggleBookmark(currentQ.id)}
              >
                <Bookmark size={14} /> {state.bookmarks[currentQ.id] ? '已收藏' : '收藏'}
              </button>
            </div>

            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#526074', marginBottom: '6px' }}>
              第 {safeIdx + 1} 題（編號 {currentQ.id}）
            </div>

            {currentQ.promptEn && <p className="prompt-en">{currentQ.promptEn}</p>}
            <p className={`prompt-zh ${currentQ.promptEn ? 'sub' : ''}`}>{currentQ.promptZh}</p>

            {(() => {
              const userAns = state.tfAnswers[currentQ.id];
              const isAnswered = userAns !== undefined;
              const isCorrect = isAnswered && userAns === currentQ.answer;

              const trueCls =
                isAnswered && userAns === true
                  ? currentQ.answer === true
                    ? 'tf-choice selected-correct'
                    : 'tf-choice selected-wrong'
                  : isAnswered && currentQ.answer === true
                  ? 'tf-choice selected-correct'
                  : 'tf-choice';

              const falseCls =
                isAnswered && userAns === false
                  ? currentQ.answer === false
                    ? 'tf-choice selected-correct'
                    : 'tf-choice selected-wrong'
                  : isAnswered && currentQ.answer === false
                  ? 'tf-choice selected-correct'
                  : 'tf-choice';

              return (
                <>
                  <div className="tf-buttons">
                    <button
                      className={trueCls}
                      onClick={() => onAnswer(currentQ.id, true)}
                    >
                      <CheckCircle2 size={20} /> O（正確 / True）
                    </button>
                    <button
                      className={falseCls}
                      onClick={() => onAnswer(currentQ.id, false)}
                    >
                      <XCircle size={20} /> X（錯誤 / False）
                    </button>
                  </div>

                  {isAnswered && (
                    <div className={`feedback-box ${isCorrect ? 'correct' : 'wrong'}`}>
                      <div style={{ fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>
                          {isCorrect ? '作答正確' : '作答錯誤'} ｜ 標準答案：
                          {currentQ.answer ? ' O（True）' : ' X（False）'}
                        </span>
                        <button
                          className="btn btn-sm"
                          onClick={() => onClear(currentQ.id)}
                        >
                          <RotateCcw size={13} /> 重做此題
                        </button>
                      </div>
                      <div style={{ fontSize: '0.92rem' }}>{currentQ.explanation}</div>
                      {currentQ.trapNote && (
                        <div className="trap-banner">
                          <AlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                          <strong>考題陷阱提示：</strong>
                          {currentQ.trapNote}
                        </div>
                      )}
                    </div>
                  )}
                </>
              );
            })()}

            <div className="question-footer">
              <button
                className="btn"
                disabled={safeIdx === 0}
                onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
              >
                <ChevronLeft size={16} /> 上一題
              </button>
              <span style={{ fontSize: '0.84rem', color: '#526074' }}>
                {safeIdx + 1} / {filtered.length}
              </span>
              <button
                className="btn btn-primary"
                disabled={safeIdx >= filtered.length - 1}
                onClick={() => setCurrentIdx((p) => Math.min(filtered.length - 1, p + 1))}
              >
                下一題 <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
