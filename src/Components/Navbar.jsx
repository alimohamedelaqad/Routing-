import React, { useEffect , useState } from "react";
import { Link , NavLink } from "react-router-dom";

function Navbar() {
    const [isScrolling , setIsScrolling] = useState(false);
    const handleUserScroll=()=>{
        console.log(window.scrollY);
        if(window.scrollY > 35){
            setIsScrolling(true);
        }else{
            setIsScrolling(false);
        }
    }
    useEffect(() => {
        window.addEventListener("scroll",handleUserScroll);
      
    },[]);
  return (
    <nav className={`${isScrolling ? 'py-4':"py-8"} bg-secoundry transition-[padding] duration-500  text-white  fixed top-0 left-0 right-0`}>
      <div className="container flex items-center justify-between">
        <h2 className="font-bold text-4xl uppercase">
          <Link to={"/"}>start framework</Link>
        </h2>
        <ul className="center">
          <li>
            <NavLink to={"about"} className={"uppercase font-bold p-2"}>
              about
            </NavLink>
          </li>

          <li>
            <NavLink to={"portfolio"} className={"uppercase font-bold p-2"}>
              portfolio
            </NavLink>
          </li>

          <li>
            <NavLink to={"contact"} className={"uppercase font-bold p-2"}>
              contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
