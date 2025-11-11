import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { socket } from '../socket';

export default function Lobby(){
  const { code } = useParams();
  const [players,setPlayers] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{
    socket.on('server:player_joined', data => {
      setPlayers(data.players);
    });
    socket.on('server:show_question', q => {
      navigate('/game/' + code);
    });
    return ()=>{
      socket.off('server:player_joined');
      socket.off('server:show_question');
    }
  },[]);

  const start = ()=> socket.emit('host:start_game', { code });

  return (
    <div style={{padding:20}}>
      <h2>Lobby: {code}</h2>
      <ul>{players.map(p=> <li key={p.playerId}>{p.name} - {p.score}</li>)}</ul>
      <button onClick={start}>Start Game</button>
    </div>
  )
}
