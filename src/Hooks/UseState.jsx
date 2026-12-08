//counter application using useState hook
//syntax
//const [state, setState] = useState(initialState);

import {useState} from 'react';

function UseState() {
    const [count, setCount] =useState(0);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-800 text-white">
        <h1 className="text-green-300">Count: {count}</h1>
        <button onClick={() => setCount(count + 1)}>Increment</button><br />


        <button onClick={() => setCount(count - 1)}>Decrement</button><br />

        <button onClick={() => setCount(0)}>Reset</button>
      
    </div>
  )
}

export default UseState
