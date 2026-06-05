import { useRef, useState } from "react";
import  Form from "./Form";
import Video from "./Video";

function App(){



  const [time,setTime]= useState(0); 
  const inservalIdRef= useRef(null);
  
  

  // let intervalID=null;
  function handleStart(){
     
    if(inservalIdRef.current!=null){
      // clearInterval(inservalIdRef.current);
      return;
    }
     inservalIdRef.current= setInterval(()=>{
        setTime(time=>time+1);
        console.log("time interval");
      },1000);
  }

  function handleStop(){
    console.log("handleStopppp")
      clearInterval(inservalIdRef.current);
  }


  function handleReset(){
    clearInterval(inservalIdRef.current);
    inservalIdRef.current=null;
    setTime(0);
  }

  return (<>


      
  <h1>StopWatch:{time}</h1>
      
      <div>
        <button onClick={handleStart}>start</button>
        <button onClick={handleStop}>stop</button>
        <button onClick={handleReset}>reset</button>
      </div>
      
      <Form></Form>
      <Video></Video>

  </>)
}



export default App;