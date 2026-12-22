import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Pencil,
  Minus,
  ArrowRight,
  Square,
  Circle,
  Type,
  Eraser,
  Undo2,
  Trash2,
  Download,
  Eye,
  EyeOff,
  Bookmark,
  CheckCircle2,
} from 'lucide-react';
import { CHAPTER_META, PracticeState } from '../types/question';
import { DIAGRAM_QUESTIONS } from '../data/diagramQuestions';
import { DiagramSvg } from './DiagramSvgs';

interface Props {
  state: PracticeState;
  onTogglePoint: (id: string, idx: number) => void;
  onSaveDrawing: (id: string, dataUrl: string) => void;
  onToggleBookmark: (id: string) => void;
}

type Tool = 'pen' | 'line' | 'arrow' | 'rect' | 'circle' | 'text' | 'eraser';

const COLORS = ['#1b3a63', '#0f766e', '#b91c1c', '#d97706', '#2563eb', '#1e293b'];
const CANVAS_W = 820;
const CANVAS_H = 480;

export const DiagramStudio: React.FC<Props> = ({
  state,
  onTogglePoint,
  onSaveDrawing,
  onToggleBookmark,
}) => {
  const [selectedId, setSelectedId] = useState<string>(DIAGRAM_QUESTIONS[0].id);
  const [showRef, setShowRef] = useState<boolean>(false);
  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState<string>(COLORS[0]);
  const [lineWidth, setLineWidth] = useState<number>(3);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const startPtRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const snapshotRef = useRef<ImageData | null>(null);
  const historyRef = useRef<string[]>([]);

  const currentQ = DIAGRAM_QUESTIONS.find((q) => q.id === selectedId) ?? DIAGRAM_QUESTIONS[0];

  const fillWhiteBackground = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    // 繪製淡格線輔助對齊
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let x = 20; x < CANVAS_W; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_H);
      ctx.stroke();
    }
    for (let y = 20; y < CANVAS_H; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }
    ctx.restore();
  }, []);

  // 切換題目時載入對應已儲存畫布
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    fillWhiteBackground(ctx);
    historyRef.current = [];

    const saved = state.diagramDrawings[currentQ.id];
    if (saved) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
      };
      img.src = saved;
    }
  }, [currentQ.id, fillWhiteBackground]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  };

  const pushHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const snap = canvas.toDataURL('image/png');
    historyRef.current = [...historyRef.current.slice(-19), snap];
  };

  const persistCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    onSaveDrawing(currentQ.id, canvas.toDataURL('image/png'));
  };

  const drawArrow = (
    ctx: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ) => {
    const headLen = 12 + lineWidth * 1.5;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLen * Math.cos(angle - Math.PI / 6),
      y2 - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      x2 - headLen * Math.cos(angle + Math.PI / 6),
      y2 - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pt = getCoords(e);

    if (tool === 'text') {
      const label = window.prompt('請輸入圖解標註文字（例如：Router A / IPsec GW / POP）：');
      if (label && label.trim()) {
        pushHistory();
        ctx.save();
        ctx.fillStyle = color;
        ctx.font = 'bold 16px "Segoe UI", "Microsoft JhengHei", sans-serif';
        ctx.fillText(label.trim(), pt.x, pt.y);
        ctx.restore();
        persistCanvas();
      }
      return;
    }

    canvas.setPointerCapture(e.pointerId);
    pushHistory();
    isDrawingRef.current = true;
    startPtRef.current = pt;
    snapshotRef.current = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = tool === 'eraser' ? lineWidth * 5 : lineWidth;

    if (tool === 'pen' || tool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pt = getCoords(e);
    const start = startPtRef.current;

    if (tool === 'pen' || tool === 'eraser') {
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      return;
    }

    if (snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    if (tool === 'line') {
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else if (tool === 'arrow') {
      drawArrow(ctx, start.x, start.y, pt.x, pt.y);
    } else if (tool === 'rect') {
      ctx.strokeRect(start.x, start.y, pt.x - start.x, pt.y - start.y);
    } else if (tool === 'circle') {
      const rx = Math.abs(pt.x - start.x) / 2;
      const ry = Math.abs(pt.y - start.y) / 2;
      const cx = (start.x + pt.x) / 2;
      const cy = (start.y + pt.y) / 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    snapshotRef.current = null;
    persistCanvas();
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || historyRef.current.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const prevUrl = historyRef.current.pop()!;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
      persistCanvas();
    };
    img.src = prevUrl;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    pushHistory();
    fillWhiteBackground(ctx);
    persistCanvas();
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `${currentQ.id}_${currentQ.title.slice(0, 12)}.png`;
    a.click();
  };

  const checked = state.diagramCheckedPoints[currentQ.id] ?? [];
  const pct = Math.round((checked.length / currentQ.checklist.length) * 100);

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">畫圖題互動練習工作坊（純歷屆考古題庫）</h1>
          <p className="section-desc">
            精選 9 題 100% 來自歷屆考古題庫的畫圖與拓樸／封包結構題。先在白板盲畫草圖，再點選「顯示標準向量圖解」比對並逐項勾選必備得分要素。
          </p>
        </div>
      </div>

      <div className="practice-layout">
        {/* Left List */}
        <div className="navigator-card" style={{ padding: '12px' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1b3a63', marginBottom: '10px' }}>
            歷屆畫圖題清單（{DIAGRAM_QUESTIONS.length} 題）
          </div>
          {DIAGRAM_QUESTIONS.map((q, idx) => {
            const pts = state.diagramCheckedPoints[q.id]?.length ?? 0;
            const total = q.checklist.length;
            const hasDrawing = Boolean(state.diagramDrawings[q.id]);
            return (
              <button
                key={q.id}
                className={`list-item-btn ${q.id === currentQ.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedId(q.id);
                  setShowRef(false);
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1b3a63' }}>
                    #{idx + 1} · {q.chapter}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: pts === total ? '#15803d' : '#64748b', fontWeight: 600 }}>
                    {hasDrawing ? '已繪圖 · ' : ''}
                    {pts}/{total}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#16202e', lineHeight: 1.4 }}>
                  {q.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#526074', marginTop: '3px' }}>
                  {q.examRefs}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Workspace */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
            <div className="badge-row">
              <span className="tag tag-chapter">{CHAPTER_META[currentQ.chapter].label}</span>
              <span className="tag tag-past">考古出處：{currentQ.examRefs}</span>
            </div>
            <button
              className={`btn btn-sm ${state.bookmarks[currentQ.id] ? 'btn-primary' : ''}`}
              onClick={() => onToggleBookmark(currentQ.id)}
            >
              <Bookmark size={14} /> {state.bookmarks[currentQ.id] ? '已收藏' : '收藏'}
            </button>
          </div>

          <h2 style={{ margin: '4px 0 8px', fontSize: '1.15rem', color: '#1b3a63' }}>
            {currentQ.title}
          </h2>
          <p className="prompt-zh" style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '8px', border: '1px solid #dde3ec', marginBottom: '12px' }}>
            {currentQ.prompt}
          </p>

          {/* Canvas Drawing Board */}
          <div>
            <div className="canvas-toolbar">
              {(
                [
                  { id: 'pen', label: '畫筆', icon: Pencil },
                  { id: 'line', label: '直線', icon: Minus },
                  { id: 'arrow', label: '箭頭', icon: ArrowRight },
                  { id: 'rect', label: '方框', icon: Square },
                  { id: 'circle', label: '圓形', icon: Circle },
                  { id: 'text', label: '文字', icon: Type },
                  { id: 'eraser', label: '橡皮擦', icon: Eraser },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`tool-btn ${tool === item.id ? 'active' : ''}`}
                    onClick={() => setTool(item.id)}
                  >
                    <Icon size={14} /> {item.label}
                  </button>
                );
              })}

              <span style={{ width: '1px', height: '20px', background: '#cbd5e1', margin: '0 4px' }} />

              {COLORS.map((c) => (
                <button
                  key={c}
                  className={`color-swatch ${color === c && tool !== 'eraser' ? 'active' : ''}`}
                  style={{ background: c }}
                  onClick={() => {
                    setColor(c);
                    if (tool === 'eraser') setTool('pen');
                  }}
                  title={c}
                />
              ))}

              <select
                className="filter-select"
                style={{ padding: '4px 6px', fontSize: '0.78rem' }}
                value={lineWidth}
                onChange={(e) => setLineWidth(Number(e.target.value))}
              >
                <option value={2}>細線</option>
                <option value={3}>中線</option>
                <option value={5}>粗線</option>
              </select>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
                <button className="tool-btn" onClick={handleUndo} title="復原上一步">
                  <Undo2 size={14} /> 復原
                </button>
                <button className="tool-btn" onClick={handleClear} title="清空畫布">
                  <Trash2 size={14} /> 清空
                </button>
                <button className="tool-btn" onClick={handleDownloadPng} title="下載手繪草圖">
                  <Download size={14} /> PNG
                </button>
              </div>
            </div>

            <div className="canvas-frame">
              <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className="drawing-canvas"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
              />
            </div>
          </div>

          {/* Toggle Reference Diagram */}
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <button
              className="btn btn-primary"
              onClick={() => setShowRef((v) => !v)}
            >
              {showRef ? <EyeOff size={16} /> : <Eye size={16} />}
              {showRef ? '隱藏標準參考圖解' : '顯示標準向量參考圖解與檢核表'}
            </button>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: pct >= 80 ? '#15803d' : '#1b3a63' }}>
              <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              圖解要素檢核：{checked.length} / {currentQ.checklist.length}（{pct}%）
            </div>
          </div>

          {showRef && (
            <div style={{ marginTop: '14px' }}>
              <div className="svg-reference-box">
                <DiagramSvg svgKey={currentQ.svgKey} />
              </div>

              <div className="checklist-box">
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1b3a63', marginBottom: '6px' }}>
                  畫圖題必備得分要素檢核表（對照你的手繪圖逐項勾選）
                </div>
                {currentQ.checklist.map((item, idx) => (
                  <label key={idx} className="check-item">
                    <input
                      type="checkbox"
                      checked={checked.includes(idx)}
                      onChange={() => onTogglePoint(currentQ.id, idx)}
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>

              <div className="feedback-box" style={{ marginTop: '12px' }}>
                <strong>命題重點與繪圖建議：</strong>
                <div style={{ marginTop: '4px', fontSize: '0.91rem' }}>{currentQ.explanation}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
