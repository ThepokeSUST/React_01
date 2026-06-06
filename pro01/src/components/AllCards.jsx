
import {  useContext } from "react";
import {ProductContext} from '../App';


function AllCards(){


    const {data}= useContext(ProductContext);

    console.log(data.length)
    return (<>
      
      <div id="container" className="mt-8 flex flex-wrap w-[80%] justify-center gap-1">
    
        
          {
            data.map((ele)=>(
                <div key={ele.id} className="bg-red-500 w-[25%]" >
                    
                    <img src={ele.images[0]}  alt="image"></img>
                    <p >{ele.title}</p>
                </div>    
            ))
          }


      </div>
    
    </>)
}


export default AllCards;