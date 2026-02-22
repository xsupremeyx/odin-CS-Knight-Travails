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
    // 
}

export { knightPossibleMoves, positionToKey, keyToPosition, knightMoves };

