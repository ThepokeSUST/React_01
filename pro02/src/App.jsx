import Body from './Components/Body.jsx'
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Resume from './Components/Resume.jsx';
import Contact from './Components/Contact.jsx'
import About from './Components/About.jsx'
import Home from './Components/Home.jsx';
import PageNotFound from './Components/PageNotFound.jsx';
function App(){

  return (<>
   
     {/* <div id="container" className="w-screen ">
        
          <nav className="bg-gray-500 flex justify-between p-2 " >
                <h1>logo</h1>
                <div className="flex gap-10">
                  <p>Projects</p>
                  <p>about us</p>
                  <p>contact</p>
                </div>
          </nav>
        
     </div> */}

     <Routes>
           <Route path='*' element={<PageNotFound></PageNotFound>}></Route>



           {/* for header and footer to all component */}
           <Route path='/' element={<Home></Home>}>
               <Route path='/' element={<Body/>}></Route>
               <Route path='/resume' element={<Resume/>} />
                 <Route path='/about' element={<About></About>}></Route>
                 <Route path='/contact' element={<Contact></Contact>}/>
           </Route>
          
         
           



     </Routes>


  </>)
}


export default App;