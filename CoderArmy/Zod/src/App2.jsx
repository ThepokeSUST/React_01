import { useForm } from "react-hook-form";

import { useState } from "react";

function App2(){

    
    console.log("render");
    const {register,handleSubmit,formState:{errors}}= useForm()
   
    function submitForm(data){
        console.log(data);
    }

  return (<>

       <form action="" onSubmit={handleSubmit(submitForm)}>
          
              <div>

                <label htmlFor="name">Name:</label>
                <input type="text" {...register("name",
                    {
                        required:"cant be empty"
                    }
                )} />
                {errors.name&&<span style={{backgroundColor:"red"}}>{errors.name.message}</span>}
              </div>
                 <div>

                <label htmlFor="age">age:</label>
                <input type="number" {...register("age",{
                     
                       min:{
                        value:10,
                        message:"minimum age 10"
                       },
                       max:{
                        value:50,
                        message:"maximum age 50"
                       }
                })} />
                {errors.age&&<span>{errors.age.message}</span>}
              </div>
                 <div>

                <label htmlFor="password">password:</label>
                <input type="text" {...register("password",
                    {
                        minLength:{
                            value:4,
                            message:"min length 4"
                        },
                        maxLength:{
                            value:8,
                            message:"max length 8"
                        }
                    }
                )} />
                {errors.password&&<span>{errors.password.message}</span>}
              </div>
              <button>Submit</button>
        </form>        

  </>)
}


export default App2;