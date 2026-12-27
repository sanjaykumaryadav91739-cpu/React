import { useState } from "react";


function App(){
  let [count,setCount]=useState(0);
  function incrementNumber(){
    count++;
    // this is DOM direct manupulation it is never do document.querySelector('h1').textContent=`Counter: ${count}`;
    setCount(count);
  }

  return(
    <>
      <h1>Counter: {count}</h1>
      <button onClick={incrementNumber}>Increment</button>
    </>
  )
}

export default App;