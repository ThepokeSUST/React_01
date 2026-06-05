import { useRef, useState } from "react";
import Rmemo from './Rmemo';




function Form(){

    console.log("render App")


    const [email,setEmail]= useState('');
    const nameRef= useRef(null);

    function handleEmail(e){
        console.log(e.target.value);
        setEmail(e.target.value);
    }


    function handleName(e){
        // console.log(e.target.value);
        console.log(nameRef.current.value);
    }
    return (<>
    <div>
        <form action="">

             <input type="email" onChange={handleEmail} placeholder="email"/>
             <input type="text" onChange={handleName} ref={nameRef} placeholder="name"  />
        </form>
        <Rmemo user={{name:"dipok",age:22}}></Rmemo>
    </div>
    </>)
}




export default Form;