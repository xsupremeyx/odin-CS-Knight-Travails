// knight.spec.js
import { positionToKey, keyToPosition, knightPossibleMoves } from './knight.js'; 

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