import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { socket } from '../socket';

export default function Join(){
  const [name,setName] = useState('');
  const [code,setCode] = useState('');
  const navigate = useNavigate();

  const join = () => {
    socket.emit('player:join', { name, code }, (ack) => {
      if(ack.ok){
        localStorage.setItem('playerId', ack.playerId);
        navigate('/lobby/' + code);
      } else {
        alert('Error: ' + ack.error);
      }
    })
  }

  return (
    <div style={{padding:20}}>
      <h2>Join</h2>
      <input placeholder='name' value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder='code' value={code} onChange={e=>setCode(e.target.value)} />
      <button onClick={join}>Join</button>
    </div>
  )
}
