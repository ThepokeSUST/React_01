
import {Routes,Route,Link} from 'react-router-dom'
import Body from './components/Body';
import Match from './components/Match'
function App(){

  return<>
    
     <Routes>
         
            <Route path='/' element={<Body></Body>}></Route>
            <Route path='/matchDetails/:id' element={<Match></Match>}></Route>
     </Routes>
   
  </>
}

export default App;