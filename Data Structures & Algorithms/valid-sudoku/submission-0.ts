class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rowsSets: Array<Set<string>> = Array.from({ length: board.length }, () => new Set());
        const columnsSets: Array<Set<string>> = Array.from(
            { length: board.length },
            () => new Set(),
        );
        const squaresSets: Array<Set<string>> = Array.from(
            { length: board.length },
            () => new Set(),
        );

        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board.length; j++) {
                if (board[i][j] === ".") {
                    continue;
                }

                const squareIndex = Math.floor(i / 3) * 3 + Math.floor(j / 3);

                if (
                    rowsSets[i].has(board[i][j]) ||
                    columnsSets[j].has(board[i][j]) ||
                    squaresSets[squareIndex].has(board[i][j])
                ) {
                    return false;
                }

                rowsSets[i].add(board[i][j]);
                columnsSets[j].add(board[i][j]);
                squaresSets[squareIndex].add(board[i][j]);
            }
        }

        return true;
    }
}
