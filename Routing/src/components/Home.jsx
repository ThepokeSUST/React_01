import {Link,Outlet} from 'react-router-dom'

function Home() {
  return (
    <>
      
      <div className="min-h-screen bg-gray-50">
        <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">

         
          
          {/* Logo */}
          <div className="text-2xl font-bold text-gray-800">
            Logo
          </div>

          {/* Menu */}
          <div className="flex gap-8 text-gray-700 font-medium">
            {/* <a href="/resume"> </a> */}
            <Link to={'/resume'}><p className="hover:text-blue-600 cursor-pointer transition">Resume</p></Link>
           <a href="/projects"> <p className="hover:text-blue-600 cursor-pointer transition">Projects</p></a>
            <a href="/about"><p className="hover:text-blue-600 cursor-pointer transition">About</p></a>
          </div>
        </nav>

      
          <Outlet></Outlet>
      </div>
        
    </>
  );
}

export default Home;