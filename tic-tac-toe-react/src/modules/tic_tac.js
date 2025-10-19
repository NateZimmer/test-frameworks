
class BoardData {
    constructor() {
        this.turn = 'X';
        this.data = Array(9).fill(null);
        this.winner = null;
    }

    // Check if a player is the winner 
    static checkWinner(board){
        let e = board.data;
        let isDraw = false, isWin = true, plays =0;
    
        // Check how many plays occurred
        plays = e.reduce( (acc,pv)=> {
            return pv != null ? acc+1 : acc
        },0)
        let wins = [
            [0,1,2],[3,4,5],[6,7,8], // rows
            [0,3,6],[1,4,7],[2,5,8], // cols
            [0,4,8],[2,4,6] // digaonals
        ];
        for(var win of wins) // for each win condition
        {
            isWin = true;
            for (var id of win) // for each id of win condition 
            {
                isWin = isWin && (e[id] == board.turn) // does ID match current turn 
                if(isWin == false) break;
            }
            if(isWin) break;
        }
        if(!isWin && plays == 9)
            return 'draw'
        return isWin ? board.turn : null;
    }

    static boardUpdate(iboard, id){
        let board = {... iboard};
        board.data = [ ... iboard.data]; 
        
        if(id < 0) // check for reset (id = -1)
            return new BoardData();
    
        // ensure game isn't over and that space is empty 
        if(board.winner == null && board.data[id] == null)
        {
            board.data[id] = board.turn; // enter data 
            board.winner = BoardData.checkWinner(board); // check for winner
            board.turn = board.turn == 'X' ? 'O' : 'X'; // change turn 
        }
        return {... board}
    }
}

export default BoardData;

