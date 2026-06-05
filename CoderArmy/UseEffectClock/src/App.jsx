import { useEffect, useState } from "react";



function App(){


  const [time,setTime]= useState(new Date().toLocaleTimeString())

  const [clkshow,setClhshow]= useState(true);

  useEffect(()=>{
     if(!clkshow) return;
    const interval= setInterval(()=>{
      const t= new Date().toLocaleTimeString();
        console.log("hi");
      setTime(t);
     },1000);
    
     return ()=>{
       clearInterval(interval);
     }

  },[clkshow]);


  return (<>
     <h1>Clock</h1>

     <button onClick={()=>{setClhshow(!clkshow)}}>{clkshow?"Hide":"Show"}</button>

     {clkshow&&<h2>Stopwatch:{time}</h2>}



     <div>
      <button>start</button>
      <button>stop</button>
      <button>reset</button>
     </div>

  </>)
}


export default App;