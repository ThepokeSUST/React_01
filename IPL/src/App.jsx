import { useEffect, useState } from 'react';
import data from './utils/data'
import { Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import Matchinfo from './components/Matchinfo';
import Nav from './components/Nav';
import PointsTable from './components/PointsTable';
function App(){
    return<>

    <Routes>

        <Route path='/' element={<Nav></Nav>}>
               <Route path='/' element={<Home></Home>}></Route>
               <Route path='/table' element={<PointsTable></PointsTable>}></Route>
        </Route>
  
       <Route path='/match/:mid/:team1/:team2' element={<Matchinfo></Matchinfo>}></Route>
    </Routes>
    </>
  
}


export default App;