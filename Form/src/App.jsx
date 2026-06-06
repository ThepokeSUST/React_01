import { useRef, useState } from "react";




function App(){



  const [email,setEmail]= useState('');
  const [password,setPassword]=useState('');
   
  const name2= useRef('')

  console.log("this is App rendering");

  // function formsubmit(e){
  //   console.log("hello");
  //   e.preventDefault();
  //   // e.target.value="";
  // }
     function formsubmit(e) {
    // e.preventDefault();

    // const email = e.target.email.value;
    // const password = e.target.password.value;

    // console.log(email);
    // console.log(password);

    // e.target.reset(); // clears all inputs
}



function handleClick(e){
    e.preventDefault();
    console.log(email);
    console.log(password);
    console.log(name2.current);
}

  return (<>
      <h1>this is form handling</h1>
      <div>
        <form onSubmit={formsubmit} action="">

            <input type="text" placeholder="email" name="email" onChange={e=> setEmail(e.target.value)} value={email} />
            <br />
            <input type="password" placeholder="password" name="password" onChange={e=> setPassword(e.target.value)} />

            <br />
            <input type="text" name="name2" onChange={e=> name2.current=e.target.value} />
            <button onClick={handleClick} >submit</button>
        </form>


        <a href="">gotonext</a>
      </div>
  </>)
}

export default App;