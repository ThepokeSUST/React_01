


// const root= document.getElementById("root");

// function change(){
// root.textContent="hewllo world"
// }

const element=React.createElement('h1',null,"this is dipok");
console.log(element);
const root= ReactDOM.createRoot(document.getElementById("root"));
root.render(element);

const ele=<h1>WELCOME TO THE HELL</h1>
console.log(ele);
ReactDOM.createRoot(document.body).render(ele);