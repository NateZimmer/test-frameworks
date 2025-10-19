
import { useReducer } from 'react';
import BoardData from "../modules/tic_tac.js"

export default function Board() {
    let [board,dispatch] = useReducer(BoardData.boardUpdate, new BoardData());
  return (
    <>
        <div style={{display:"inline-grid", gridTemplateColumns:"auto auto auto"}}>
            {
                board.data.map((item,id)=>{ // for each data item, render a button sqare
                return <button key={id} className="square" onClick={()=>{dispatch(id)}}>{item}</button>})
            }
        </div>
        { // return game state message 
            board.winner == null ? <h2>Player {board.turn} turn</h2> :
            board.winner == 'draw' ? 
            <h2>It's a draw!</h2> : 
            <h2>Winner is {board.winner}!</h2>
        }
        <button onClick={()=>{dispatch(-1)}}>Reset</button>
    </>
  )
}