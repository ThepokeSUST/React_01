import { useRef, useState } from "react";

import List from "./List";


function App(){


     const data=useRef({title:'',des:''});
     const [todolist,setTodolist]= useState([]);



     function handleDelete(idx){
       
       setTodolist(todolist.filter((item,i)=> i!=idx));
     }

     function handleAdd(){
     
        console.log('handleAdd')
      setTodolist([...todolist,{...data.current}]);
        
     }

  return(<>
    <div id="container" className="flex bg-black text-white flex-col items-center justify-evenly h-screen ">


         
           <h1 className="text-3xl ">TODO LIST</h1>

           <div>
               <input placeholder="title" name='title' className="bg-white text-black p-1" onChange={
                (e)=>{
                 data.current.title=e.target.value;
                }
               }></input>
               <br></br>
               <br />
               <input placeholder="description" className="text-black bg-white p-1" onChange={(e)=>{
                data.current.des=e.target.value;
               }}></input>
               <br />
               <button className="bg-gray-400 rounded-md mt-2 px-10 ml-6" onClick={handleAdd}>ADD</button>

           </div>

        
           

    </div>
      <List items={todolist} handleDelete={handleDelete}></List>
     
  </>)
}


export default App;
