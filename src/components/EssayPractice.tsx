import React, { useState, useMemo } from 'react';
import { Eye, EyeOff, Bookmark, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CHAPTER_META, ChapterId, PracticeState } from '../types/question';
import { ESSAY_QUESTIONS } from '../data/essayQuestions';

interface Props {
  state: PracticeState;
  onChangeDraft: (id: string, text: string) => void;
  onTogglePoint: (id: string, idx: number) => void;
  onToggleBookmark: (id: string) => void;
}

function renderFormattedAnswer(md: string): React.ReactNode {
  const lines = md.split('\n');
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed === '---') {
      nodes.push(
        <hr
          key={key++}
          style={{ border: 'none', borderTop: '1px solid #dde3ec', margin: '14px 0' }}
        />
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      nodes.push(
        <h3
          key={key++}
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(4)) }}
        />
      );
      i++;
      continue;
    }

    // Markdown table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      lines[i + 1].trim().startsWith('|---')
    ) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const headers = tableLines[0].split('|').map((s) => s.trim()).filter(Boolean);
      const rows = tableLines
        .slice(2)
        .map((l) => l.split('|').map((s) => s.trim()).filter(Boolean));
      nodes.push(
        <div key={key++} style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                {headers.map((h, hIdx) => (
                  <th key={hIdx} dangerouslySetInnerHTML={{ __html: formatInline(h) }} />
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} dangerouslySetInnerHTML={{ __html: formatInline(cell) }} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Bullet or numbered list
    if (/^\s*(\* |- |\d+\. )/.test(rawLine)) {
      const listItems: { text: string; indent: boolean }[] = [];
      while (i < lines.length && /^\s*(\* |- |\d+\. )/.test(lines[i])) {
        const lineStr = lines[i];
        const indent = /^\s{2,}/.test(lineStr);
        const text = lineStr.replace(/^\s*(\* |- |\d+\. )/, '');
        listItems.push({ text, indent });
        i++;
      }
      nodes.push(
        <ul key={key++} style={{ margin: '6px 0 10px', paddingLeft: '20px' }}>
          {listItems.map((item, idx) => (
            <li
              key={idx}
              style={{
                marginBottom: '5px',
                marginLeft: item.indent ? '18px' : '0',
                listStyleType: item.indent ? 'circle' : 'disc',
              }}
              dangerouslySetInnerHTML={{ __html: formatInline(item.text) }}
            />
          ))}
        </ul>
      );
      continue;
    }

    // Normal paragraph (group consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      lines[i].trim() !== '---' &&
      !lines[i].trim().startsWith('### ') &&
      !lines[i].trim().startsWith('|') &&
      !/^\s*(\* |- |\d+\. )/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    nodes.push(
      <p
        key={key++}
        style={{ margin: '6px 0 10px', lineHeight: 1.7 }}
        dangerouslySetInnerHTML={{ __html: formatInline(paraLines.join('<br/>')) }}
      />
    );
  }

  return nodes;
}

function formatInline(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/&lt;br\s*\/?&gt;/gi, '<br/>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

export const EssayPractice: React.FC<Props> = ({
  state,
  onChangeDraft,
  onTogglePoint,
  onToggleBookmark,
}) => {
  const [chapter, setChapter] = useState<ChapterId | 'ALL'>('ALL');
  const [selectedId, setSelectedId] = useState<string>(ESSAY_QUESTIONS[0].id);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const filtered = useMemo(() => {
    return ESSAY_QUESTIONS.filter((q) => chapter === 'ALL' || q.chapter === chapter);
  }, [chapter]);

  const currentQ = filtered.find((q) => q.id === selectedId) ?? filtered[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setShowSolution(false);
  };

  if (!currentQ) {
    return (
      <div className="card">
        <p>目前篩選條件無歷屆問答題。</p>
      </div>
    );
  }

  const checked = state.essayCheckedPoints[currentQ.id] ?? [];
  const scorePct = Math.round((checked.length / currentQ.keyPoints.length) * 100);

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">問答／申論題實戰區（純歷屆考古題庫）</h1>
          <p className="section-desc">
            100% 收錄 95 至 110 學年度歷屆期末考實際出過的 15 道核心問答題，按考頻排序。先於下方演練作答，再展開評分要點檢核表與滿分詳解自評。
          </p>
        </div>
        <select
          className="filter-select"
          value={chapter}
          onChange={(e) => setChapter(e.target.value as ChapterId | 'ALL')}
        >
          <option value="ALL">全部章節（15 題）</option>
          {(Object.keys(CHAPTER_META) as ChapterId[]).map((ch) => (
            <option key={ch} value={ch}>
              {CHAPTER_META[ch].label}
            </option>
          ))}
        </select>
      </div>

      <div className="practice-layout">
        {/* Left List */}
        <div className="navigator-card" style={{ padding: '12px' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1b3a63', marginBottom: '10px' }}>
            歷屆問答題清單（{filtered.length} 題）
          </div>
          {filtered.map((q, idx) => {
            const pts = state.essayCheckedPoints[q.id]?.length ?? 0;
            const total = q.keyPoints.length;
            const isActive = q.id === currentQ.id;
            return (
              <button
                key={q.id}
                className={`list-item-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(q.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1b3a63' }}>
                    #{idx + 1} · {q.chapter}
                  </span>
                  <span style={{ fontSize: '0.73rem', color: pts === total ? '#15803d' : '#64748b', fontWeight: 600 }}>
                    自檢 {pts}/{total}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#16202e', lineHeight: 1.4 }}>
                  {q.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#b91c1c', marginTop: '3px' }}>
                  {q.frequency}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
            <div className="badge-row">
              <span className="tag tag-chapter">{CHAPTER_META[currentQ.chapter].label}</span>
              <span className="tag tag-high">{currentQ.frequency}</span>
              <span className="tag tag-ref">出題年度：{currentQ.examRefs}</span>
            </div>
            <button
              className={`btn btn-sm ${state.bookmarks[currentQ.id] ? 'btn-primary' : ''}`}
              onClick={() => onToggleBookmark(currentQ.id)}
            >
              <Bookmark size={14} /> {state.bookmarks[currentQ.id] ? '已收藏' : '收藏'}
            </button>
          </div>

          <h2 style={{ margin: '4px 0 10px', fontSize: '1.15rem', color: '#1b3a63' }}>
            {currentQ.title}
          </h2>
          <p className="prompt-zh" style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '8px', border: '1px solid #dde3ec' }}>
            {currentQ.prompt}
          </p>

          <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#526074', marginBottom: '6px' }}>
            擬答草稿區（自動儲存至本機，亦可搭配紙筆練習）：
          </label>
          <textarea
            className="essay-textarea"
            placeholder="在此條列你的答案架構、專有名詞與關鍵步驟..."
            value={state.essayDrafts[currentQ.id] ?? ''}
            onChange={(e) => onChangeDraft(currentQ.id, e.target.value)}
          />

          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <button
              className="btn btn-primary"
              onClick={() => setShowSolution((v) => !v)}
            >
              {showSolution ? <EyeOff size={16} /> : <Eye size={16} />}
              {showSolution ? '隱藏參考詳解與評分檢核表' : '核對評分要點與滿分參考詳解'}
            </button>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: scorePct >= 80 ? '#15803d' : '#1b3a63' }}>
              <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              評分要點自評達成率：{checked.length} / {currentQ.keyPoints.length}（{scorePct}%）
            </div>
          </div>

          {showSolution && (
            <>
              <div className="checklist-box">
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1b3a63', marginBottom: '8px' }}>
                  評分要點自檢清單（勾選你剛剛有寫出來的關鍵得分項）
                </div>
                {currentQ.keyPoints.map((pt, idx) => (
                  <label key={idx} className="check-item">
                    <input
                      type="checkbox"
                      checked={checked.includes(idx)}
                      onChange={() => onTogglePoint(currentQ.id, idx)}
                    />
                    <span>{pt}</span>
                  </label>
                ))}
              </div>

              {currentQ.commonMistakes && (
                <div className="trap-banner">
                  <AlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                  <strong>閱卷扣分提醒：</strong>
                  {currentQ.commonMistakes}
                </div>
              )}

              <div className="model-answer">
                {renderFormattedAnswer(currentQ.modelAnswer)}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
