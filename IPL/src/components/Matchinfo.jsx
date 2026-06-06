import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import InpageNavigation from "./InpageNavigation";
import match from "../utils/match";
import team1 from "../utils/team1";
import team2 from "../utils/team2";

function Matchinfo(){

    let [matchdata,setmatchdata]=useState({});
    let [team1data,setteam1]=useState({});
    let [team2data,setteam2]=useState({});

   let id = useParams();



   useEffect(()=>{
    setmatchdata(match);
    setteam1(team1);
    setteam2(team2);
   },[])
//    console.log(id)




    return<>

        
        <div>MatchDetails</div>

        {
            !Boolean(matchdata.team1)? <h1>Loading...</h1>:(<InpageNavigation teams={[matchdata.team1.teamsname,matchdata.team2.teamsname]}>
               {
                <div id={"one"} key={'one'}>

                    {
                        team1data.player[0].player.map((ele)=>(
                           <div key={ele.id}>
                           <h1>{ele.name}</h1>
                           {
                            ele.captain?<p>Captain</p>:true
                           }
                           <p>{ele.role}</p>

                           </div>
                        ))
                    }

                </div>

               }
               {
                <div id="two" key={'two'}>

                    {
                        team2data.player[0].player.map((ele)=>(
                           <div key={ele.id}>
                           <h1>{ele.name}</h1>
                           {
                            ele.captain?<p>Captain</p>:true
                           }
                           <p>{ele.role}</p>

                           </div>
                        ))
                    }

                </div>
               }
              
            </InpageNavigation>)
        }
       

   

         
    </>
}

export default Matchinfo;