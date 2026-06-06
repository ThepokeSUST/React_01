

function List({items,handleDelete}){
   console.log("this is List");
   console.log(items)

    return (<>

      <div className=" flex gap-10 flex-col">
          <h1 className="text-center">Work List</h1>
         <div className="p-10 bg-orange-300 flex gap-5">
             {
            items.map((item,idx)=>(
              
                <div key={idx} className="bg-blue-500  w-32">
                    <h1>{item.title}</h1>
                    <p>{item.des}</p>
                     <button className="bg-red-400 rounded-md mt-2 ml-10 " onClick={()=> handleDelete(idx)}>Delete</button>
                </div>
               
            ))
          }
         </div>
      </div>
    </>)
}

export default List;