

async function getMatch(id){
  
    const url = `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${id}`;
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
	const result = await response.json();
	// console.log(result);
    return result;
} catch (error) {
	console.error(error);
    return null;
}

}