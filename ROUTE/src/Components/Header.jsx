
import {Link} from 'react-router-dom';




function Header(){


    return (<>
     <div>
           <nav className='flex justify-evenly'>
         

         <Link to='/about'>about</Link>
         <Link to='/'>home</Link>

     </nav>
     </div>
    </>)
}


export default Header;