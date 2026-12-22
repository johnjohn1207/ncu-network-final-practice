import React, { useState, useEffect } from 'react';
import { Play, Pause, Send, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import {
  TrueFalseQuestion,
  McqQuestion,
  EssayQuestion,
  DiagramQuestion,
  CHAPTER_META,
} from '../types/question';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalseQuestions';
import { MCQ_QUESTIONS } from '../data/mcqQuestions';
import { ESSAY_QUESTIONS } from '../data/essayQuestions';
import { DIAGRAM_QUESTIONS } from '../data/diagramQuestions';
import { DiagramSvg } from './DiagramSvgs';

interface Props {
  onSyncTfAnswer: (id: string, value: boolean) => void;
  onSyncMcqAnswer: (id: string, index: number) => void;
}

interface MockPaper {
  tf: TrueFalseQuestion[];
  mcq: McqQuestion[];
  essays: EssayQuestion[];
  diagram: DiagramQuestion;
}

function sampleRandom<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

function generatePaper(tfCount: number, mcqCount: number): MockPaper {
  // 確保必考的 Router 問答題一定納入第 1 題申論，第 2 題從其他核心考古題隨機抽取
  const routerEssay = ESSAY_QUESTIONS[0];
  const otherEssays = sampleRandom(ESSAY_QUESTIONS.slice(1, 12), 1);
  return {
    tf: sampleRandom(TRUE_FALSE_QUESTIONS, tfCount),
    mcq: sampleRandom(MCQ_QUESTIONS, mcqCount),
    essays: [routerEssay, ...otherEssays],
    diagram: sampleRandom(DIAGRAM_QUESTIONS, 1)[0],
  };
}

function formatClock(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const MockExamMode: React.FC<Props> = ({ onSyncTfAnswer, onSyncMcqAnswer }) => {
  const [paper, setPaper] = useState<MockPaper | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(120 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [tfAns, setTfAns] = useState<Record<string, boolean>>({});
  const [mcqAns, setMcqAns] = useState<Record<string, number>>({});
  const [essayNotes, setEssayNotes] = useState<Record<string, string>>({});
  const [essaySelfScore, setEssaySelfScore] = useState<Record<string, number>>({});
  const [diagSelfScore, setDiagSelfScore] = useState<number>(0);

  const [preset, setPreset] = useState<'full' | 'quick'>('full');

  useEffect(() => {
    if (!running || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, submitted]);

  const startExam = () => {
    const tfN = preset === 'full' ? 35 : 15;
    const mcqN = preset === 'full' ? 20 : 10;
    const mins = preset === 'full' ? 120 : 45;
    setPaper(generatePaper(tfN, mcqN));
    setSecondsLeft(mins * 60);
    setRunning(true);
    setSubmitted(false);
    setTfAns({});
    setMcqAns({});
    setEssayNotes({});
    setEssaySelfScore({});
    setDiagSelfScore(0);
  };

  const handleSubmit = () => {
    if (!paper) return;
    if (!window.confirm('確定交卷？系統將自動批改是非題與選擇題，並同步作答紀錄至主錯題本。')) {
      return;
    }
    Object.entries(tfAns).forEach(([id, val]) => onSyncTfAnswer(id, val));
    Object.entries(mcqAns).forEach(([id, idx]) => onSyncMcqAnswer(id, idx));
    setRunning(false);
    setSubmitted(true);
  };

  if (!paper) {
    return (
      <div className="card" style={{ maxWidth: '760px', margin: '0 auto', padding: '28px 30px' }}>
        <h1 className="section-title" style={{ marginBottom: '8px' }}>期末計時模擬考模式</h1>
        <p className="section-desc" style={{ marginBottom: '20px' }}>
          比照中央大學資管所企業電腦網路期末考真實配分結構，混合抽題並計時作答。交卷後自動批改客觀題，並將答題結果寫入主錯題本供考前衝刺複習。
        </p>

        <div className="mock-preset-grid">
          <button
            className={`list-item-btn ${preset === 'full' ? 'active' : ''}`}
            style={{ padding: '16px' }}
            onClick={() => setPreset('full')}
          >
            <div style={{ fontWeight: 700, fontSize: '1rem', color: '#1b3a63', marginBottom: '4px' }}>
              完整期末模擬卷（120 分鐘）
            </div>
            <div style={{ fontSize: '0.84rem', color: '#526074' }}>
              是非 35 題（35 分）＋選擇 20 題（30 分）＋歷屆申論 2 題（20 分，含必考 Router）＋歷屆畫圖 1 題（15 分）
            </div>
          </button>

          <button
            className={`list-item-btn ${preset === 'quick' ? 'active' : ''}`}
            style={{ padding: '16px' }}
            onClick={() => setPreset('quick')}
          >
            <div style={{ fontWeight: 700, fontSize: '1rem', color: '#1b3a63', marginBottom: '4px' }}>
              快速衝刺模擬卷（45 分鐘）
            </div>
            <div style={{ fontSize: '0.84rem', color: '#526074' }}>
              是非 15 題（35 分）＋選擇 10 題（30 分）＋歷屆申論 2 題（20 分）＋歷屆畫圖 1 題（15 分）
            </div>
          </button>
        </div>

        <button className="btn btn-primary" style={{ padding: '11px 22px', fontSize: '0.96rem' }} onClick={startExam}>
          <Play size={16} /> 開始抽題並啟動計時
        </button>
      </div>
    );
  }

  const tfCorrect = paper.tf.filter((q) => tfAns[q.id] === q.answer).length;
  const mcqCorrect = paper.mcq.filter((q) => mcqAns[q.id] === q.answerIndex).length;
  const tfScore = Math.round((tfCorrect / paper.tf.length) * 35 * 10) / 10;
  const mcqScore = Math.round((mcqCorrect / paper.mcq.length) * 30 * 10) / 10;
  const essayTotalSelf = paper.essays.reduce((sum, q) => sum + (essaySelfScore[q.id] ?? 0), 0);
  const grandTotal = Math.round((tfScore + mcqScore + essayTotalSelf + diagSelfScore) * 10) / 10;

  return (
    <div>
      <div className="exam-banner">
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.08rem' }}>
            {preset === 'full' ? '完整期末模擬考（100 分制）' : '快速衝刺模擬考（100 分制）'}
          </div>
          <div style={{ fontSize: '0.83rem', opacity: 0.85 }}>
            是非已答 {Object.keys(tfAns).length}/{paper.tf.length}｜選擇已答 {Object.keys(mcqAns).length}/{paper.mcq.length}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div className="timer-display">{formatClock(secondsLeft)}</div>
          {!submitted && (
            <>
              <button className="btn btn-sm" onClick={() => setRunning((r) => !r)}>
                {running ? <Pause size={14} /> : <Play size={14} />}
                {running ? '暫停' : '繼續'}
              </button>
              <button className="btn btn-accent" onClick={handleSubmit}>
                <Send size={15} /> 交卷批改
              </button>
            </>
          )}
          <button className="btn btn-sm" onClick={startExam}>
            <RefreshCw size={14} /> 重新抽題
          </button>
        </div>
      </div>

      {submitted && (
        <div className="card" style={{ marginBottom: '20px', borderLeft: '5px solid #0f766e' }}>
          <h2 style={{ margin: '0 0 10px', fontSize: '1.2rem', color: '#0f766e' }}>
            模擬考批改結果總覽（總估分：{grandTotal} / 100）
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', fontSize: '0.9rem' }}>
            <div>一、是非題（35%）：<strong>{tfScore}</strong> 分（對 {tfCorrect}/{paper.tf.length}）</div>
            <div>二、選擇題（30%）：<strong>{mcqScore}</strong> 分（對 {mcqCorrect}/{paper.mcq.length}）</div>
            <div>三、申論題自評（20%）：<strong>{essayTotalSelf}</strong> 分</div>
            <div>四、畫圖題自評（15%）：<strong>{diagSelfScore}</strong> 分</div>
          </div>
          <p style={{ margin: '10px 0 0', fontSize: '0.84rem', color: '#526074' }}>
            所有是非題與選擇題作答紀錄已同步寫入主系統，可回到儀表板或各頁籤篩選「僅看錯題」複習。
          </p>
        </div>
      )}

      {/* Part 1: True/False */}
      <div className="card" style={{ marginBottom: '18px' }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.1rem', color: '#1b3a63' }}>
          第一大題：是非題（{paper.tf.length} 題，占 35 分）
        </h2>
        {paper.tf.map((q, idx) => {
          const val = tfAns[q.id];
          const isCorrect = val === q.answer;
          return (
            <div
              key={q.id}
              style={{
                padding: '12px 0',
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <div style={{ fontSize: '0.92rem', fontWeight: 600, marginBottom: '6px' }}>
                ({idx + 1}) [{q.chapter}] {q.promptEn ? `${q.promptEn} ` : ''}
                <span style={{ color: q.promptEn ? '#526074' : '#16202e', fontWeight: q.promptEn ? 500 : 600 }}>
                  {q.promptZh}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  className={`btn btn-sm ${val === true ? 'btn-primary' : ''}`}
                  disabled={submitted}
                  onClick={() => setTfAns((p) => ({ ...p, [q.id]: true }))}
                >
                  O（正確）
                </button>
                <button
                  className={`btn btn-sm ${val === false ? 'btn-primary' : ''}`}
                  disabled={submitted}
                  onClick={() => setTfAns((p) => ({ ...p, [q.id]: false }))}
                >
                  X（錯誤）
                </button>
                {submitted && (
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: isCorrect ? '#15803d' : '#b91c1c' }}>
                    {isCorrect ? <CheckCircle2 size={14} style={{ verticalAlign: 'middle' }} /> : <XCircle size={14} style={{ verticalAlign: 'middle' }} />}{' '}
                    正解：{q.answer ? 'O' : 'X'} ｜ {q.explanation}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Part 2: MCQ */}
      <div className="card" style={{ marginBottom: '18px' }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.1rem', color: '#1b3a63' }}>
          第二大題：單選題（{paper.mcq.length} 題，占 30 分）
        </h2>
        {paper.mcq.map((q, idx) => {
          const picked = mcqAns[q.id];
          const isCorrect = picked === q.answerIndex;
          return (
            <div key={q.id} style={{ padding: '14px 0', borderBottom: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: '8px' }}>
                ({idx + 1}) [{q.chapter}] {q.prompt}
              </div>
              {q.codeOrTable && <pre className="code-block">{q.codeOrTable}</pre>}
              <div className="mcq-options" style={{ margin: '8px 0' }}>
                {q.options.map((opt, oIdx) => {
                  let cls = 'mcq-option';
                  if (submitted) {
                    if (oIdx === q.answerIndex) cls += ' correct';
                    else if (oIdx === picked) cls += ' wrong';
                  } else if (oIdx === picked) {
                    cls += ' correct';
                  }
                  return (
                    <button
                      key={oIdx}
                      className={cls}
                      disabled={submitted}
                      style={{ padding: '9px 12px', fontSize: '0.88rem' }}
                      onClick={() => setMcqAns((p) => ({ ...p, [q.id]: oIdx }))}
                    >
                      <span className="opt-letter">{LETTERS[oIdx]}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div style={{ fontSize: '0.85rem', color: isCorrect ? '#15803d' : '#b91c1c', marginTop: '6px' }}>
                  <strong>{isCorrect ? '答對' : `答錯（正解：${LETTERS[q.answerIndex]}）`}：</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Part 3: Essays */}
      <div className="card" style={{ marginBottom: '18px' }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.1rem', color: '#1b3a63' }}>
          第三大題：歷屆考古申論題（2 題，各 10 分，共 20 分）
        </h2>
        {paper.essays.map((q, idx) => (
          <div key={q.id} style={{ padding: '14px 0', borderBottom: '1px solid #e2e8f0' }}>
            <div className="badge-row">
              <span className="tag tag-chapter">{CHAPTER_META[q.chapter].label}</span>
              <span className="tag tag-high">{q.frequency}</span>
            </div>
            <div style={{ fontWeight: 700, marginBottom: '6px' }}>
              ({idx + 1}) {q.title}
            </div>
            <p className="prompt-zh" style={{ fontSize: '0.92rem' }}>{q.prompt}</p>
            <textarea
              className="essay-textarea"
              style={{ minHeight: '120px' }}
              disabled={submitted}
              placeholder="請寫下核心要點..."
              value={essayNotes[q.id] ?? ''}
              onChange={(e) => setEssayNotes((p) => ({ ...p, [q.id]: e.target.value }))}
            />
            {submitted && (
              <div className="checklist-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <strong>核心評分要點對照：</strong>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                    本題自評給分（0–10）：
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={essaySelfScore[q.id] ?? 0}
                      onChange={(e) =>
                        setEssaySelfScore((p) => ({
                          ...p,
                          [q.id]: Math.max(0, Math.min(10, Number(e.target.value))),
                        }))
                      }
                      style={{ width: '60px', marginLeft: '6px', padding: '3px 6px' }}
                    />
                  </label>
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.86rem' }}>
                  {q.keyPoints.map((kp, kIdx) => (
                    <li key={kIdx} style={{ marginBottom: '4px' }}>{kp}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Part 4: Diagram */}
      <div className="card">
        <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem', color: '#1b3a63' }}>
          第四大題：歷屆考古畫圖題（1 題，占 15 分）
        </h2>
        <div className="badge-row">
          <span className="tag tag-chapter">{CHAPTER_META[paper.diagram.chapter].label}</span>
          <span className="tag tag-past">{paper.diagram.examRefs}</span>
        </div>
        <div style={{ fontWeight: 700, marginBottom: '6px' }}>{paper.diagram.title}</div>
        <p className="prompt-zh" style={{ fontSize: '0.92rem' }}>
          {paper.diagram.prompt}（請在手邊白紙繪製完整圖示，交卷後核對標準向量圖解自評）
        </p>

        {submitted && (
          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong>標準參考向量圖解：</strong>
              <label style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                畫圖題自評給分（0–15）：
                <input
                  type="number"
                  min={0}
                  max={15}
                  value={diagSelfScore}
                  onChange={(e) => setDiagSelfScore(Math.max(0, Math.min(15, Number(e.target.value))))}
                  style={{ width: '64px', marginLeft: '6px', padding: '3px 6px' }}
                />
              </label>
            </div>
            <div className="svg-reference-box">
              <DiagramSvg svgKey={paper.diagram.svgKey} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
