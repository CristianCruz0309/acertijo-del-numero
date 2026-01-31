import React from 'react';
import './App.css';
import Titulo from './Titulo';
import Juego from './Juego';

function App() {
  return (
    <div className='App'>
      <Titulo></Titulo>
      <Juego limite={10}></Juego>
    </div>
  )
}

export default App;
