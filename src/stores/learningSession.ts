import { create } from "zustand";

export type LexemeSummary = {
  id: string;
  canonicalText: string;
  occurrenceCount?: number;
};

type LearningSessionState = {
  subgraphNodes: LexemeSummary[];
  pendingLexemeIds: string[];
  masteredLexemeIds: string[];
  setSubgraph: (nodes: LexemeSummary[]) => void;
  markMastered: (lexemeId: string) => void;
  resetSession: () => void;
};

export const useLearningSessionStore = create<LearningSessionState>((set) => ({
  subgraphNodes: [],
  pendingLexemeIds: [],
  masteredLexemeIds: [],

  setSubgraph: (nodes) =>
    set({
      subgraphNodes: nodes,
      pendingLexemeIds: nodes.map((n) => n.id),
      masteredLexemeIds: [],
    }),

  markMastered: (lexemeId) =>
    set((state) => ({
      masteredLexemeIds: state.masteredLexemeIds.includes(lexemeId)
        ? state.masteredLexemeIds
        : [...state.masteredLexemeIds, lexemeId],
      pendingLexemeIds: state.pendingLexemeIds.filter((id) => id !== lexemeId),
    })),

  resetSession: () =>
    set({
      subgraphNodes: [],
      pendingLexemeIds: [],
      masteredLexemeIds: [],
    }),
}));
