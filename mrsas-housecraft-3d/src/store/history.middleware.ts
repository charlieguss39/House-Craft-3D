import { Project } from '../model';

export interface HistoryState {
  past: Project[];
  future: Project[];
  maxHistory: number;
  inTransaction: boolean;
  transactionSnapshot: Project | null;
}

export const createInitialHistory = (maxHistory = 200): HistoryState => ({
  past: [],
  future: [],
  maxHistory,
  inTransaction: false,
  transactionSnapshot: null,
});

export const pushHistory = (
  history: HistoryState,
  current: Project,
  newProject: Project
): HistoryState => {
  // If we're inside a transaction (e.g. continuous pointer drag), don't record intermediate states
  if (history.inTransaction) {
    return history;
  }

  const past = [...history.past, current];
  if (past.length > history.maxHistory) {
    past.shift();
  }

  return {
    ...history,
    past,
    future: [], // clear redo branch on new action
  };
};

export const startTransaction = (history: HistoryState, current: Project): HistoryState => {
  if (history.inTransaction) return history;
  return {
    ...history,
    inTransaction: true,
    transactionSnapshot: current,
  };
};

export const commitTransaction = (
  history: HistoryState,
  current: Project
): { history: HistoryState; shouldSave: boolean } => {
  if (!history.inTransaction || !history.transactionSnapshot) {
    return { history, shouldSave: false };
  }

  const snapshot = history.transactionSnapshot;
  const isIdentical = JSON.stringify(snapshot) === JSON.stringify(current);

  if (isIdentical) {
    return {
      history: {
        ...history,
        inTransaction: false,
        transactionSnapshot: null,
      },
      shouldSave: false,
    };
  }

  const past = [...history.past, snapshot];
  if (past.length > history.maxHistory) {
    past.shift();
  }

  return {
    history: {
      ...history,
      past,
      future: [],
      inTransaction: false,
      transactionSnapshot: null,
    },
    shouldSave: true,
  };
};

export const undoHistory = (
  history: HistoryState,
  current: Project
): { previous: Project; history: HistoryState } | null => {
  if (history.past.length === 0) return null;

  const past = [...history.past];
  const previous = past.pop()!;
  const future = [current, ...history.future];

  return {
    previous,
    history: {
      ...history,
      past,
      future,
    },
  };
};

export const redoHistory = (
  history: HistoryState,
  current: Project
): { next: Project; history: HistoryState } | null => {
  if (history.future.length === 0) return null;

  const future = [...history.future];
  const next = future.shift()!;
  const past = [...history.past, current];

  return {
    next,
    history: {
      ...history,
      past,
      future,
    },
  };
};
