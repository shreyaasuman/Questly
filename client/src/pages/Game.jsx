import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import { socket } from '../socket';

export default function Game(){
  const { code } = useParams();
  const [question, setQuestion] = useState(null);
  const [players, setPlayers] = useState([]);

  useEffect(()=>{
    socket.on('server:show_question', q => {
      setQuestion(q);
    });
    socket.on('server:leaderboard_update', d => {
      setPlayers(d.top);
    });
    return ()=>{
      socket.off('server:show_question');
      socket.off('server:leaderboard_update');
    }
  },[]);

  const answer = (idx) => {
    const playerId = localStorage.getItem('playerId');
    socket.emit('player:submit_answer', { code, playerId, questionId: question.questionId, selectedIndex: idx }, (ack)=>{
      console.log('ack', ack);
    });
  }

  return (
    <div style={{padding:20}}>
      <h2>Game: {code}</h2>
      {question ? (
        <div>
          <h3>{question.text}</h3>
          {question.options.map((o,i)=> <button key={i} onClick={()=>answer(i)} style={{display:'block',margin:8}}>{o}</button>)}
        </div>
      ) : <div>Waiting for question...</div>}

      <h3>Leaderboard</h3>
      <ul>{players.map(p=> <li key={p.playerId}>{p.name} - {p.score}</li>)}</ul>
    </div>
  )
}
