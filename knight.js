const knightPossibleMoves = (start) => {
    const [startX, startY] = start;
    const possibleMoves = [];
    const relativeMoves = [
        [2, 1], [2, -1], [-2, 1], [-2, -1],
        [1, 2], [1, -2], [-1, 2], [-1, -2]
    ];

    relativeMoves.forEach(offset => {
        const newX = startX + offset[0];
        const newY = startY + offset[1];
        if (newX >= 0 && newX < 8 && newY >= 0 && newY < 8) {
            possibleMoves.push([newX, newY]);
        }
    });
    return possibleMoves;
}

const positionToKey = (position) => {
    return position.join(',');
}

const keyToPosition = (key) => {
    return key.split(',').map(Number);
}

const knightMoves = (start,end) => {
    const startKey = positionToKey(start);
    const endKey = positionToKey(end);
    const queue = [];
    const visited = new Set();
    const parentMap = new Map();

    if (startKey === endKey) return;
    queue.push(start);
    visited.add(startKey);
    parentMap.set(startKey, null);

    while (queue.length > 0){
        const current = queue.shift();
        const currentKey = positionToKey(current);

        if(currentKey === endKey){
            // Stop behaviour
        }
        const moves = knightPossibleMoves(current);
        for (const move of moves){
            const moveKey = positionToKey(move);
            if(!visited.has(moveKey)){
                visited.add(moveKey);
                parentMap.set(moveKey,currentKey);
                queue.push(move);
            }
        }
    }
}

export { knightPossibleMoves, positionToKey, keyToPosition, knightMoves };

