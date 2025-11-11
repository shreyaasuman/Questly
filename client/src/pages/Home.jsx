import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div style={{padding:20}}>
      <h1>Questly</h1>
      <Link to='/host'><button>Host a Game</button></Link>
      <Link to='/join'><button style={{marginLeft:10}}>Join a Game</button></Link>
    </div>
  )
}
