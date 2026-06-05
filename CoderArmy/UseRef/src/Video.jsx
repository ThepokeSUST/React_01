import { useRef } from "react";






function Video(){


    const VideoRef= useRef(null);



    function handleStart(){

        // console.log(VideoRef.current);
        // console.dir(VideoRef.current);

        VideoRef.current.play();

    }

    function handleStop(){
        VideoRef.current.pause();
       
    }

    function handleRestart(){
        VideoRef.current.currentTime=0
    
    }

    function handleI10sec(){
        VideoRef.current.currentTime+=10;
    }
    function handleR10sec(){
        VideoRef.current.currentTime-=10;
    }
    return (<>
       
        
        <video src="/cricket.mp4" width={"400px"} height={"400px"} ref={VideoRef}></video>
        <div>
            <button onClick={handleStart}>start</button>
            <button onClick={handleStop}>stop</button>
            <button onClick={handleRestart}>reStart</button>
            <button onClick={handleI10sec}>+10sec</button>
            <button onClick={handleR10sec}>-10sec</button>



        </div>
    
    </>)
}



export default Video;