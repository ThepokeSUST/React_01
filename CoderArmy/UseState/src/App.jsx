import { useState } from "react";



function App(){
   

  // let count=0;
  const [count,setCount]= useState(0);

  function increaseNumber(){
    // count++;
    // console.log(count);
    // document.getElementById("counter").innerText=`Counter: ${count}`
    setCount(count+1);
  }

  console.log("This is the App()")


  return (
    <>
      <p id="counter">Counter: {count}</p>
      <button onClick={increaseNumber}>Increment</button>
    </>  
  )
}



export default App;