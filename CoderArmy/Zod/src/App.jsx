import { useState } from "react";

function App(){

   const [name,setName]= useState('');
   const [email,setEmail]= useState('');
   const [age,setAge]=useState('')
   const [password,setPassword]=useState('');

   console.log("render");
   function handleSubmit(){


   }

  return (<>

     <div>Form</div>
     <form action="" onSubmit={handleSubmit}>
         <div> <input type="text" onChange={(e)=> setName(e.target.value)} value={name} /></div>
        <div>
          <input type="text" onChange={(e)=> setEmail(e.target.value)} value={email} />
        </div>
        <div>
          <input type="password" onChange={(e)=> setPassword(e.target.value)} value={password} />
        </div>

        <button>SUBMIT</button>

     </form>
        
        

  </>)
}


export default App;