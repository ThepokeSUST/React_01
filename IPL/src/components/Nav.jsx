import {Outlet,Link} from 'react-router-dom'

import InpageNavigation from './InpageNavigation';

function Nav(){



    return (<>
        {/* <h1>this is navbar</h1> */}
        <div className='flex gap-3'>

        <InpageNavigation teams={[{title:'matches',path:'/'},{title:'table',path:'/table'},{title:'news',path:'/news'}]}>

        </InpageNavigation>

            
           {/* <Link to={'/'}>   <h1>Matchs</h1></Link>
           <Link to={'/table'}> <h1>Table</h1></Link> */}
        </div>
        <Outlet></Outlet>
    </>)
}




export default Nav;