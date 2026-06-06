import {Routes,Route,Router} from "react-router-dom"
import Body from "./components/Body"
import About from "./components/About";
import Home from "./components/Home";
function App(){


  return (<>
    
    
      <Routes>


          <Route path="/" element={<Home/>} >
               <Route path="/" element={<Body></Body>}></Route>
               <Route path="/resume" element={<h1>this is resume</h1> }></Route>
          
          </Route>
         
          <Route path="/about" element={<About></About>}></Route>
          <Route path="*" element={<h1>PAge not found</h1>} ></Route>

      </Routes>
      
  
  </>)
}


export default App;