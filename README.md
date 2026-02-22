# Knights Travails ♞

This project is part of **The Odin Project – JavaScript Course**.  
It solves the **Knights Travails** problem using **Breadth-First Search (BFS)** to find the shortest path a knight can take on a standard 8×8 chessboard.

---

## 📖 Problem Description

A knight on a chessboard moves in an **L-shape**:
- Two squares in one direction
- One square perpendicular to that direction

Given a **start** square and an **end** square, the task is to compute the **shortest possible path** the knight can take, including **all intermediate squares**.

Multiple shortest paths may exist — any valid shortest path is acceptable.

---

## 🧠 Solution Approach

### Why Breadth-First Search (BFS)?
- Every knight move has equal cost (1 move)
- BFS guarantees the **shortest path** in an unweighted graph
- DFS is unsuitable because it may explore longer paths first

### How the Board Is Modeled
- Each square is treated as a **node**
- Each valid knight move is an **edge**
- The graph is **implicit** (generated dynamically, not stored)

---

## 🧩 Key Implementation Details

### Position Representation
- Board positions are represented as `[x, y]`
- For efficient lookups in parentMap and comparisons, positions are converted to string keys: `"x,y"`

### Visited Tracking
- A `Set` tracks visited squares
- Prevents revisiting the same square and infinite loops

### Parent Tracking
- A `Map` stores how each square was reached
- Enables path reconstruction after reaching the destination

### Path Reconstruction
- Once the destination is found, the algorithm:
  - Walks backward using the parent map
  - Reverses the result to produce the correct path

---

## 🧪 Testing

This project uses **Jest** for testing.

Tests verify:
- Correct knight movement rules
- Shortest path correctness
- No repeated squares (no cycles)
- Correct handling of multiple valid shortest paths
- Edge cases such as start and end being the same square

---

## ▶️ Usage

Test Commands:

```bash
npm install
npm test knight.spec.js
```

Example Usage:>

```js
knightMoves([0, 0], [3, 3]);
```

Possible output:

```
[[0, 0],[2, 1],[3, 3]]
```

or:

```
[[0, 0],[1, 2],[3, 3]]
```

---

## ⏱️ Complexity

- **Time Complexity:** O(64)
- **Space Complexity:** O(64)

---

## ✅ Status

✔ BFS correctly implemented  
✔ Shortest path guaranteed  
✔ Edge cases handled  
✔ Fully tested  

---

## 🙌 Credits

- The Odin Project
- Khan Academy — Graphs & Breadth-First Search