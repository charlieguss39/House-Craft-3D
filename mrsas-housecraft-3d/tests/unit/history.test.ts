import { describe, it, expect } from 'vitest';
import {
  createInitialHistory,
  pushHistory,
  undoHistory,
  redoHistory,
  startTransaction,
  commitTransaction,
} from '../src/store/history.middleware';
import { createDefaultProject } from '../src/store/project.store';

describe('History Middleware (Undo/Redo & Transactions)', () => {
  it('initializes with empty past and future', () => {
    const history = createInitialHistory(200);
    expect(history.past).toHaveLength(0);
    expect(history.future).toHaveLength(0);
    expect(history.maxHistory).toBe(200);
  });

  it('records project states on pushHistory and clears redo branch', () => {
    let history = createInitialHistory(200);
    const p1 = createDefaultProject();
    const p2 = { ...p1, name: 'Renamed Project' };

    history = pushHistory(history, p1, p2);
    expect(history.past).toHaveLength(1);
    expect(history.past[0].name).toBe('Modern Eco Villa');

    // Test undo
    const undoRes = undoHistory(history, p2);
    expect(undoRes).not.toBeNull();
    expect(undoRes!.previous.name).toBe('Modern Eco Villa');
    expect(undoRes!.history.future).toHaveLength(1);

    // Test redo
    const redoRes = redoHistory(undoRes!.history, undoRes!.previous);
    expect(redoRes).not.toBeNull();
    expect(redoRes!.next.name).toBe('Renamed Project');
  });

  it('batches continuous transaction updates into a single undo step', () => {
    let history = createInitialHistory(200);
    const p1 = createDefaultProject();

    // Start drag
    history = startTransaction(history, p1);
    expect(history.inTransaction).toBe(true);

    // Multiple drag movements (should not pollute history while in transaction)
    const pIntermediate1 = { ...p1, name: 'Drag Tick 1' };
    history = pushHistory(history, p1, pIntermediate1);
    expect(history.past).toHaveLength(0);

    const pFinal = { ...p1, name: 'Drag Released' };
    // Commit transaction
    const { history: committedHistory, shouldSave } = commitTransaction(history, pFinal);
    expect(shouldSave).toBe(true);
    expect(committedHistory.inTransaction).toBe(false);
    expect(committedHistory.past).toHaveLength(1);
    expect(committedHistory.past[0].name).toBe('Modern Eco Villa');
  });
});
