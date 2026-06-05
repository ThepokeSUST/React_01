import React from 'react';

const Sum= React.memo(()=>{

      function calculate(){
        let sum=0;

        for(let i=0;i<1000;i++){
            sum+=i;
        }

        return sum;

      }
      


      const total=calculate();



     console.log("Sum render");
    return (
    <>
       
       <h1>This is our math Library</h1>
       <h2>Sum:{total}</h2>
    </>)

})



// function Sum(){


//       function calculate(){
//         let sum=0;

//         for(let i=0;i<1000;i++){
//             sum+=i;
//         }

//         return sum;

//       }
      


//       const total=calculate();



//      console.log("Sum render");
//     return (
//     <>
       
//        <h1>This is our math Library</h1>
//        <h2>Sum:{total}</h2>
//     </>)
// }

export default Sum;