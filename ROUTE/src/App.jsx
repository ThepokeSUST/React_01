import {Routes,Route} from 'react-router-dom'
import Homepage from './Components/Homepage'
import Body from '../../pro02/src/Components/Body';
import About from '../../pro02/src/Components/About';

function App(){

  return (<>

    <Routes>
          <Route path='/' element={<Homepage/>}>

            <Route path='/' element={<Body/>}></Route>
            <Route path='/about' element={<About/>}></Route>
          </Route>
    </Routes>

  </>)
}


export default App;