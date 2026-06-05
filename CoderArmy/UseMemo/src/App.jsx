import { useState } from "react"
import Sum from "./Sum.jsx"



function App(){



  const [counter,setCounter]= useState(0);
  
  console.log("App render"); 

  return (<>
      
      <h1>Counter: {counter}</h1>
      <button onClick={()=> setCounter(counter+1)}>Increase</button>
      <Sum></Sum>
  </>)
}

export default App;