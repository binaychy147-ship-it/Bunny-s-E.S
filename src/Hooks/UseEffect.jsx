//UseEffect is a hook that allows you to perform side effects in function components. It is similar to lifecycle methods in class components, such as componentDidMount, componentDidUpdate, and componentWillUnmount.
//syntax
//useEffect(() => {
//  // code to run on mount and update
//  return () => {
//    // code to run on unmount
//  };
//}, [dependencies]);

//[dependencies] is an array of values that the effect depends on. If any of these values change, the effect will run again. If the array is empty, the effect will only run once on mount and unmount.
import { useEffect,useState } from 'react';

function UseEffect() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        document.body.style.backgroundColor = 'green';
        alert("Value updated!!"+count);
    }, [count]);
  return (
    <div>   
      <h1>UseEffect tutorial</h1>
      <button onClick={() => setCount(count + 1)}>Click me</button>
        <p>You clicked {count} times</p>
    </div>
  )
}

export default UseEffect
//add green effect to the text "UseEffect tutorial"