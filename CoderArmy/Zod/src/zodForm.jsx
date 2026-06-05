
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from "react-hook-form";
import { useState } from "react";
import {z} from 'zod'


const formSchema= z.object({
    name:z.string().min(3,"min length 3").max(10,"max length 10"),
    age:z.coerce.number().min(10,"minimum age 10").max(50,"maximum age 50"),
    email:z.email("email is invalid")
})
function ZodForm(){

    
    console.log("render");
    const {register,handleSubmit,formState:{errors}}= useForm(
        {
            resolver:zodResolver(formSchema)
        }
    )
   
    function submitForm(data){
        console.log("'''''''''''''''''''''''")
        console.log(data);
    }

  return (<>

       <form action="" onSubmit={handleSubmit(submitForm)}>
          
              <div>

                <label htmlFor="name">Name:</label>
                <input type="text" {...register("name"
                )} />
                {errors.name&&<span style={{backgroundColor:"red"}}>{errors.name.message}</span>}
              </div>
                 <div>

                <label htmlFor="age">age:</label>
                <input type="number" {...register("age")} />
                {errors.age&&<span>{errors.age.message}</span>}
              </div>
                 <div>

                <label htmlFor="password">password:</label>
                <input  {...register("password",
                )} />
                {errors.password&&<span>{errors.password.message}</span>}
              </div>

              <div>
                  <label htmlFor="email">Email:</label>
                  <input {...register('email')}/>
                  {errors.email&&<span>{errors.email.message}</span>}
              </div>

              <button>Submit</button>
        </form>        

  </>)
}


export default ZodForm;