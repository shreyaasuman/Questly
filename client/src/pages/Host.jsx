import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { socket } from '../socket';

export default function Host(){
  const [hostId,setHostId] = useState('1');
  const navigate = useNavigate();

  const create = async () => {
    socket.emit('host:create_game', { quizId: 1, hostId }, (ack) => {
      if(ack.code){
        alert('Game created: ' + ack.code);
        navigate('/lobby/' + ack.code);
      } else {
        alert('Error: ' + ack.error);
      }
    })
  }

  return (
    <div style={{padding:20}}>
      <h2>Host</h2>
      <input value={hostId} onChange={e=>setHostId(e.target.value)} />
      <button onClick={create}>Create Game (uses quiz id 1)</button>
    </div>
  )
}
