import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";



function InpageNavigation({teams,children}){


    let [index,setindex]=useState(0)
    let line=useRef();
    let btnref=useRef();
    // console.log(children)

    function toggle(btn,i){
       setindex(i)
    //    console.log(btn)
       let {offsetWidth,offsetLeft}=btn;
    //    console.log(offsetLeft);

    //    console.log(offsetWidth)
       line.current.style.width=offsetWidth+'px';
       line.current.style.left=offsetLeft+'px';



    }

    useEffect(()=>{
        toggle(btnref.current,0);
    },[])
    return(<>
    {/* <h1>inpagenavigation</h1> */}
      {/* { teams.length>2?'': } */}
      {
         teams.length>2 ?

          <div>
        {
      
        teams.map((ele,i)=>(
           <Link to={ele.path}>
              <button key={i} ref={i==0?btnref:null} className={("bg-gray-500 ml-2 px-6 duration-1000  ")+ (index==i?'text-black':'text-gray-400')} onClick={(btn)=>toggle(btn.target,i)}>{ele.title}</button>
           </Link>
          
        ))     
       }
         <hr ref={line}  className="border-black-900 relative duration-400" />
       </div>
         : (

      <>
       <div>
        {
      
        teams.map((ele,i)=>(
            <button key={i} ref={i==0?btnref:null} className={("bg-gray-500 ml-2 px-6 duration-1000  ")+ (index==i?'text-black':'text-gray-400')} onClick={(btn)=>toggle(btn.target,i)}>{ele}</button>
          
        ))     
       }
         <hr ref={line}  className="border-black-900 relative duration-400" />
       </div>
       <div>
        {
             children[index]
        }
     </div>
     </>
     )
      }
    </>)
}


export default InpageNavigation;