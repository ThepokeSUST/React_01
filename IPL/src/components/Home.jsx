import { useEffect, useState } from 'react';
import data from '../utils/data'
import { Link } from 'react-router-dom';


function Home(){Home


  let [matchData,setMatchData]=useState([])

  console.log(matchData.length)
 async function  getMatchs(){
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

  useEffect(()=>{
  // getMatchs()

  let filterdata=data.filter(ele=> ele.matchDetailsMap)
  setMatchData(filterdata);

  },[])

  return(<>
  {/* <h1>hello</h1> */}

     <div>
       {
        matchData.map(data=>(
          // <h1 key={data.matchDetailsMap.key}>{
          //     data.matchDetailsMap.key
          //   }</h1>
          data.matchDetailsMap.match.map(m=>(
           <Link to={"/match/"+m.matchInfo.matchId+'/'+m.matchInfo.team1.teamId+'/'+m.matchInfo.team2.teamId}> <h1>{m.matchInfo.team1.teamSName+"VS" + m.matchInfo.team2.teamSName} <span>{data.matchDetailsMap.key}</span></h1></Link>
          ))
        ))
       }
     </div>
  </>)
}


export default Home;