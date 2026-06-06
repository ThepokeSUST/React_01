import { olddata } from "../utils/seriseData";
import seriseData from "../utils/seriseData";
import {Link} from 'react-router-dom'
function Body(){

  console.log(olddata.length)

  console.log(seriseData.length)

  let filteredData= olddata.filter((ele)=>ele.matchDetailsMap);
  
  

   async function getData(){

    
const url = 'https://cricbuzz-cricket.p.rapidapi.com/series/v1/7607';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '9b7c59e592mshafedccb046c0962p1b654ajsne3f4663cfea4',
		'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}

     
   }




  return (<>
     <h1>Cricket info</h1>

     <div>
        {
          filteredData.map(data=> data.matchDetailsMap.match.map(match=>(
           <Link to={`/matchDetails/${match.matchInfo.matchId}`}>  <h1>{match.matchInfo.team1.teamSName} vs {match.matchInfo.team2.teamSName} {"     "} {data.matchDetailsMap.key} {match.matchInfo.status}</h1></Link>
          )))
        }
     </div>

  </>)
}

export default Body;