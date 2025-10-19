import { useState } from 'react'
import './App.css'
import Board from './components/board.jsx';
import { useParams } from 'react-router-dom';


function App({instance ='test'}) {
  let { id } = useParams(); // Get the counter ID from the route
  return (
      <div className="game" style={{display:id == instance ? '': 'none'}}> 
        <h2>Tic Tac Toe: {instance}</h2>
        <Board />
      </div>
  )
}

export default App
