import { useEffect, useState } from "react";
import pointTable from "../utils/pointTable";



function PointsTable(){

    let [pointTableData,setPointTbale]=useState([]);

    useEffect(()=>{
        setPointTbale(pointTable)
    },[])

    return (<>
      <div>
          {
            pointTable.map(({teamName,matchesPlayed,matchesWon,matchesLost,points,form},i)=>(
             <div className="flex gap-4">
                <span>{i+1}</span>
                <h1>{teamName}</h1>
                <h1>{matchesPlayed}</h1>
                <h1>{matchesWon}</h1>
                <h1>{matchesLost}</h1>
                <h1>{points}</h1>
                <span>
                    {
                         form.reverse().map((ele)=>(
                          ele=='W'?<i className="fi fi-br-check bg-green-900 rounded-md ml-2"></i>:<i className="fi fi-br-cross bg-red-900 rounded-md ml-2 "></i>
                    ))
                    }
                </span>
             </div>   
          ))
          }
      </div>
    </>)
}


export default PointsTable;