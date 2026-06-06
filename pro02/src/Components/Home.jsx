
// import { Link } from "react-router-dom"
// import { Outlet } from "react-router-dom"
// import Footer from "./Footer"
// export default function Home(){
//     return (<>
//       <div id="container" className="w-screen ">
        
//           <nav className="bg-gray-500 flex justify-between p-2 " >
//                 <h1>logo</h1>
//                 <div className="flex gap-10">

//                     {/* <a href="/resume"><p>Resume</p></a> */}
//                     <Link to='/resume'><p>Resume</p></Link>
//                     <Link to={'./about'}><p>about us</p></Link>
//                     <Link to='/contact'><p>contact</p></Link>
                 
//                 </div>
//           </nav>

//           <Outlet></Outlet>

//           <Footer></Footer>

        
//      </div>
//     </>)
// }


import { Link, Outlet } from "react-router-dom";
import Footer from "./Footer";

export default function Home(){
    return (
      <div id="container" className="min-h-screen flex flex-col">
        
          <nav className="bg-gray-500 flex justify-between p-2">
                <Link to={'/'}><h1>home</h1></Link>

                <div className="flex gap-10">
                    <Link to="/resume"><p>Resume</p></Link>
                    <Link to="/about"><p>about us</p></Link>
                    <Link to="/contact"><p>contact</p></Link>
                </div>
          </nav>

          {/* Page content */}
          <div className="flex-grow">
              <Outlet />
          </div>

          <Footer />

      </div>
    )
}