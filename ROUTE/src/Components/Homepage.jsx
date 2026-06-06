import Footer from "../../../pro02/src/Components/Footer";
import Header from "./Header";

import {Outlet} from "react-router-dom";


function Homepage(){




    return (<>
       <Header></Header>
       <Outlet></Outlet>
      <Footer></Footer>
    </>)
}


export default Homepage;