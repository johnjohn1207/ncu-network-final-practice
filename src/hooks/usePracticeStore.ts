import { useState, useEffect, useCallback } from 'react';
import { PracticeState } from '../types/question';

const STORAGE_KEY = 'ncu_network_final_practice_v1';

const EMPTY_STATE: PracticeState = {
  tfAnswers: {},
  mcqAnswers: {},
  essayDrafts: {},
  essayCheckedPoints: {},
  diagramCheckedPoints: {},
  diagramDrawings: {},
  bookmarks: {},
};

function loadInitialState(): PracticeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<PracticeState>;
    return {
      tfAnswers: parsed.tfAnswers ?? {},
      mcqAnswers: parsed.mcqAnswers ?? {},
      essayDrafts: parsed.essayDrafts ?? {},
      essayCheckedPoints: parsed.essayCheckedPoints ?? {},
      diagramCheckedPoints: parsed.diagramCheckedPoints ?? {},
      diagramDrawings: parsed.diagramDrawings ?? {},
      bookmarks: parsed.bookmarks ?? {},
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function usePracticeStore() {
  const [state, setState] = useState<PracticeState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 若畫布圖片佔用過大超出配額，略過單次寫入避免崩潰
    }
  }, [state]);

  const setTfAnswer = useCallback((id: string, value: boolean) => {
    setState((prev) => ({
      ...prev,
      tfAnswers: { ...prev.tfAnswers, [id]: value },
    }));
  }, []);

  const clearTfAnswer = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev.tfAnswers };
      delete next[id];
      return { ...prev, tfAnswers: next };
    });
  }, []);

  const setMcqAnswer = useCallback((id: string, idx: number) => {
    setState((prev) => ({
      ...prev,
      mcqAnswers: { ...prev.mcqAnswers, [id]: idx },
    }));
  }, []);

  const clearMcqAnswer = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev.mcqAnswers };
      delete next[id];
      return { ...prev, mcqAnswers: next };
    });
  }, []);

  const setEssayDraft = useCallback((id: string, text: string) => {
    setState((prev) => ({
      ...prev,
      essayDrafts: { ...prev.essayDrafts, [id]: text },
    }));
  }, []);

  const toggleEssayPoint = useCallback((id: string, pointIdx: number) => {
    setState((prev) => {
      const curr = prev.essayCheckedPoints[id] ?? [];
      const next = curr.includes(pointIdx)
        ? curr.filter((x) => x !== pointIdx)
        : [...curr, pointIdx];
      return {
        ...prev,
        essayCheckedPoints: { ...prev.essayCheckedPoints, [id]: next },
      };
    });
  }, []);

  const toggleDiagramPoint = useCallback((id: string, pointIdx: number) => {
    setState((prev) => {
      const curr = prev.diagramCheckedPoints[id] ?? [];
      const next = curr.includes(pointIdx)
        ? curr.filter((x) => x !== pointIdx)
        : [...curr, pointIdx];
      return {
        ...prev,
        diagramCheckedPoints: { ...prev.diagramCheckedPoints, [id]: next },
      };
    });
  }, []);

  const saveDiagramDrawing = useCallback((id: string, dataUrl: string) => {
    setState((prev) => ({
      ...prev,
      diagramDrawings: { ...prev.diagramDrawings, [id]: dataUrl },
    }));
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev.bookmarks };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = true;
      }
      return { ...prev, bookmarks: next };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(EMPTY_STATE);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<PracticeState>;
      setState({
        tfAnswers: parsed.tfAnswers ?? {},
        mcqAnswers: parsed.mcqAnswers ?? {},
        essayDrafts: parsed.essayDrafts ?? {},
        essayCheckedPoints: parsed.essayCheckedPoints ?? {},
        diagramCheckedPoints: parsed.diagramCheckedPoints ?? {},
        diagramDrawings: parsed.diagramDrawings ?? {},
        bookmarks: parsed.bookmarks ?? {},
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    state,
    setTfAnswer,
    clearTfAnswer,
    setMcqAnswer,
    clearMcqAnswer,
    setEssayDraft,
    toggleEssayPoint,
    toggleDiagramPoint,
    saveDiagramDrawing,
    toggleBookmark,
    resetAllProgress,
    exportProgressJson,
    importProgressJson,
  };
}
