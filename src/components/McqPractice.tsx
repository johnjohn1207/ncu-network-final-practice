import React, { useState, useMemo, useEffect } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import {
  CHAPTER_META,
  ChapterId,
  PracticeState,
  QuestionSource,
} from '../types/question';
import { MCQ_QUESTIONS } from '../data/mcqQuestions';

interface Props {
  state: PracticeState;
  onAnswer: (id: string, index: number) => void;
  onClear: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

type StatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';
const LETTERS = ['A', 'B', 'C', 'D'] as const;

function deterministicShuffle(seedStr: string): number[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [0, 1, 2, 3];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const McqPractice: React.FC<Props> = ({
  state,
  onAnswer,
  onClear,
  onToggleBookmark,
}) => {
  const [chapter, setChapter] = useState<ChapterId | 'ALL'>('ALL');
  const [source, setSource] = useState<QuestionSource | 'ALL'>('ALL');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [shuffleOpts, setShuffleOpts] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const filtered = useMemo(() => {
    return MCQ_QUESTIONS.filter((q) => {
      if (chapter !== 'ALL' && q.chapter !== chapter) return false;
      if (source !== 'ALL' && q.source !== source) return false;
      const ans = state.mcqAnswers[q.id];
      if (status === 'unanswered' && ans !== undefined) return false;
      if (status === 'wrong' && (ans === undefined || ans === q.answerIndex)) return false;
      if (status === 'bookmarked' && !state.bookmarks[q.id]) return false;
      return true;
    });
  }, [chapter, source, status, state.mcqAnswers, state.bookmarks]);

  useEffect(() => {
    setCurrentIdx(0);
  }, [chapter, source, status]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filtered.length - 1));
  const currentQ = filtered[safeIdx];

  const optionOrder = useMemo(() => {
    if (!currentQ) return [0, 1, 2, 3];
    return shuffleOpts ? deterministicShuffle(currentQ.id) : [0, 1, 2, 3];
  }, [currentQ, shuffleOpts]);

  const answeredInFiltered = filtered.filter((q) => state.mcqAnswers[q.id] !== undefined).length;
  const correctInFiltered = filtered.filter((q) => state.mcqAnswers[q.id] === q.answerIndex).length;

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">選擇題題庫（Multiple Choice）</h1>
          <p className="section-desc">
            依據歷屆高頻考點與 115 學年度 7 份期末講義完整編製 60 題，涵蓋平方反比／dB／子網路／Routing Table 計算與情境選型題，附四選項逐項解析。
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
            {(['Ch06', 'Ch07', 'Ch08', 'Ch09', 'Ch10', 'Ch11'] as ChapterId[]).map((ch) => (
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
            <option value="past_high_freq">考古高頻核心</option>
            <option value="past_exam">考古觀念延伸</option>
            <option value="slide_new">115 講義原創</option>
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

        <button
          className={`btn btn-sm ${shuffleOpts ? 'btn-primary' : ''}`}
          onClick={() => setShuffleOpts((v) => !v)}
        >
          <Shuffle size={14} /> {shuffleOpts ? '選項已打亂' : '隨機打亂選項'}
        </button>

        <div className="filter-stats">
          篩選 {filtered.length} 題｜已答 {answeredInFiltered}｜答對 {correctInFiltered}
        </div>
      </div>

      {filtered.length === 0 || !currentQ ? (
        <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }}>
          <p style={{ margin: 0, color: '#526074' }}>目前篩選條件下沒有符合的選擇題。</p>
        </div>
      ) : (
        <div className="practice-layout">
          <div className="navigator-card">
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1b3a63' }}>
              題號快速導覽（{safeIdx + 1} / {filtered.length}）
            </div>
            <div className="nav-grid">
              {filtered.map((q, idx) => {
                const ans = state.mcqAnswers[q.id];
                let cls = 'q-dot';
                if (idx === safeIdx) cls += ' current';
                if (ans !== undefined) cls += ans === q.answerIndex ? ' correct' : ' wrong';
                if (state.bookmarks[q.id]) cls += ' bookmarked';
                return (
                  <button
                    key={q.id}
                    className={cls}
                    onClick={() => setCurrentIdx(idx)}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div className="badge-row">
                <span className="tag tag-chapter">{CHAPTER_META[currentQ.chapter].label}</span>
                {currentQ.source === 'past_high_freq' && (
                  <span className="tag tag-high">考古高頻核心</span>
                )}
                {currentQ.source === 'past_exam' && (
                  <span className="tag tag-past">考古觀念延伸</span>
                )}
                {currentQ.source === 'slide_new' && (
                  <span className="tag tag-new">115 講義原創</span>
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

            <p className="prompt-zh">{currentQ.prompt}</p>

            {currentQ.codeOrTable && (
              <pre className="code-block">{currentQ.codeOrTable}</pre>
            )}

            {(() => {
              const userAns = state.mcqAnswers[currentQ.id];
              const isAnswered = userAns !== undefined;
              const isCorrect = isAnswered && userAns === currentQ.answerIndex;

              return (
                <>
                  <div className="mcq-options">
                    {optionOrder.map((origIdx, displayPos) => {
                      let cls = 'mcq-option';
                      if (isAnswered) {
                        if (origIdx === currentQ.answerIndex) {
                          cls += ' correct';
                        } else if (origIdx === userAns) {
                          cls += ' wrong';
                        }
                      }
                      return (
                        <button
                          key={origIdx}
                          className={cls}
                          onClick={() => onAnswer(currentQ.id, origIdx)}
                        >
                          <span className="opt-letter">{LETTERS[displayPos]}</span>
                          <span>{currentQ.options[origIdx]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className={`feedback-box ${isCorrect ? 'correct' : 'wrong'}`}>
                      <div style={{ fontWeight: 700, marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>
                          {isCorrect ? '作答正確' : '作答錯誤'} ｜ 正確選項為（
                          {LETTERS[optionOrder.indexOf(currentQ.answerIndex)]}）
                        </span>
                        <button
                          className="btn btn-sm"
                          onClick={() => onClear(currentQ.id)}
                        >
                          <RotateCcw size={13} /> 重做此題
                        </button>
                      </div>
                      <div style={{ fontSize: '0.92rem' }}>{currentQ.explanation}</div>
                      <div className="option-notes">
                        <strong>四選項逐項剖析：</strong>
                        {optionOrder.map((origIdx, displayPos) => (
                          <div key={origIdx}>
                            <strong>（{LETTERS[displayPos]}）</strong>
                            {currentQ.optionNotes[origIdx]}
                          </div>
                        ))}
                      </div>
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
