import { useState } from 'react';

function Counter() {
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState('');

  const incrementer = () => {
    setCounter(prev => prev + 1);
    setMessage(`Has clickeado ${counter + 1} veces`);
  };

  return (
    <div className="contador-app">
      <h2>Interactive Counter</h2>
      <p className="numero">{counter}</p>
      <button 
        onClick={incrementer}
        className="btn-primary"
      >
        Incrementar
      </button>
      {message && <p className="mensaje">{message}</p>}
    </div>
  );
}
export default Counter;