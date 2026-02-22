// knight.spec.js
import { displayMoveSequence, positionToKey, keyToPosition, knightPossibleMoves, knightMoves } from './knight.js'; 

describe('Step 1: position keying', () => {
  test('same position produces same key', () => {
    const a = positionToKey([3, 4]);
    const b = positionToKey([3, 4]);
    expect(a).toBe(b);
  });

  test('different positions produce different keys', () => {
    const a = positionToKey([3, 4]);
    const b = positionToKey([4, 3]);
    expect(a).not.toBe(b);
  });

  test('keys work correctly in a Set', () => {
    const visited = new Set();
    visited.add(positionToKey([2, 1]));

    expect(visited.has(positionToKey([2, 1]))).toBe(true);
    expect(visited.has(positionToKey([1, 2]))).toBe(false);
  });

  test('key can be converted back to position', () => {
    const pos = [6, 7];
    const key = positionToKey(pos);
    const restored = keyToPosition(key);

    expect(restored).toEqual(pos);
  });
});

describe('Step 2: knightPossibleMoves', () => {
  test('corner square [0,0] has exactly 2 valid moves', () => {
    const moves = knightPossibleMoves([0, 0]);
    expect(moves).toEqual(
      expect.arrayContaining([[2, 1], [1, 2]])
    );
    expect(moves.length).toBe(2);
  });

  test('edge-adjacent square [1,1] has exactly 4 valid moves', () => {
    const moves = knightPossibleMoves([1, 1]);
    expect(moves).toEqual(
      expect.arrayContaining([
        [3, 2],
        [3, 0],
        [2, 3],
        [0, 3]
      ])
    );
    expect(moves.length).toBe(4);
  });

  test('center square [3,3] has all 8 possible moves', () => {
    const moves = knightPossibleMoves([3, 3]);
    expect(moves.length).toBe(8);
  });

  test('no move goes outside the board', () => {
    const moves = knightPossibleMoves([3, 3]);
    moves.forEach(([x, y]) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(8);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThan(8);
    });
  });

  test('each move is returned as a coordinate pair', () => {
    const moves = knightPossibleMoves([4, 4]);
    moves.forEach(move => {
      expect(Array.isArray(move)).toBe(true);
      expect(move.length).toBe(2);
      expect(typeof move[0]).toBe('number');
      expect(typeof move[1]).toBe('number');
    });
  });
});

describe('Knight Travails BFS shortest path', () => {

  test('start equals end returns a single-square path', () => {
    expect(knightMoves([0, 0], [0, 0])).toEqual([[0, 0]]);
  });

  test('one-move path is correct', () => {
    const path = knightMoves([0, 0], [1, 2]);
    console.log(displayMoveSequence(path)); // For debugging
    expect(path[0]).toEqual([0, 0]);
    expect(path[path.length - 1]).toEqual([1, 2]);
    expect(path.length).toBe(2);
  });

  test('shortest path length for [0,0] → [3,3] is 3 squares', () => {
    const path = knightMoves([0, 0], [3, 3]);
    console.log(displayMoveSequence(path)); // For debugging
    expect(path[0]).toEqual([0, 0]);
    expect(path[path.length - 1]).toEqual([3, 3]);
    expect(path.length).toBe(3);
  });

  test('long-distance path [0,0] → [7,7] is shortest', () => {
    const path = knightMoves([0, 0], [7, 7]);
    console.log(displayMoveSequence(path)); // For debugging
    expect(path[0]).toEqual([0, 0]);
    expect(path[path.length - 1]).toEqual([7, 7]);
    expect(path.length).toBeGreaterThan(1);
  });

  test('every step in the path is a valid knight move', () => {
    const path = knightMoves([2, 2], [5, 5]);
    console.log(displayMoveSequence(path)); // For debugging
    for (let i = 0; i < path.length - 1; i++) {
      const current = path[i];
      const next = path[i + 1];

      const possible = knightPossibleMoves(current);
      expect(possible).toEqual(
        expect.arrayContaining([next])
      );
    }
  });

  test('path contains no repeated squares (no cycles)', () => {
    const path = knightMoves([1, 1], [6, 6]);
    console.log(displayMoveSequence(path)); // For debugging
    const seen = new Set(path.map(p => p.join(',')));

    expect(seen.size).toBe(path.length);
  });

});


describe('Knight Travails – multiple valid shortest paths', () => {

  test('[0,0] → [3,3] returns a valid shortest path', () => {
    const result = displayMoveSequence(
      knightMoves([0, 0], [3, 3])
    );

    const validOutputs = [
      '[0, 0] -> [2, 1] -> [3, 3]',
      '[0, 0] -> [1, 2] -> [3, 3]'
    ];

    expect(validOutputs).toContain(result);
  });

  test('[3,3] → [0,0] returns a valid shortest path', () => {
    const result = displayMoveSequence(
      knightMoves([3, 3], [0, 0])
    );

    const validOutputs = [
      '[3, 3] -> [2, 1] -> [0, 0]',
      '[3, 3] -> [1, 2] -> [0, 0]'
    ];

    expect(validOutputs).toContain(result);
  });

  test('[0,0] → [7,7] returns a valid shortest path', () => {
    const result = displayMoveSequence(
      knightMoves([0, 0], [7, 7])
    );

    const validOutputs = [
      '[0, 0] -> [2, 1] -> [4, 2] -> [6, 3] -> [4, 4] -> [6, 5] -> [7, 7]',
      '[0, 0] -> [2, 1] -> [4, 2] -> [6, 3] -> [7, 5] -> [5, 6] -> [7, 7]'
    ];

    expect(validOutputs).toContain(result);
  });

});