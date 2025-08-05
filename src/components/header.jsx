import { Link } from "react-router-dom"

function Header(){
    return <div>
        <div className="bg-green-800 w-72 h-[100vh] text-white">
            <i className="fa-solid fa-bars text-3xl ml-56 mt-4"></i>
             <ul>
          
            <div className="flex gap-7 ml-6  mt-7">
               <i className="fa-solid fa-gauge text-2xl"></i>
                <Link to="/"><li className="text-2xl font-bold">Dashboard</li> </Link> 
            </div>
            {/* //product */}
             <div className="flex gap-7 ml-6  mt-12">
               <i className="fa-brands fa-product-hunt text-2xl"></i>
               <Link to="/product"><li className="text-2xl font-bold">Product</li> </Link>
            </div>
            {/* //service */}
             <div className="flex gap-7 ml-6  mt-12">
               <i className="fa-solid fa-truck-medical text-2xl"></i>
               <Link to="/service"><li className="text-2xl font-bold">Service</li> </Link>
            </div>
            {/* //parent */}
             <div className="flex gap-7 ml-6 mt-12">
               <i className="fa-solid fa-hands-holding-child text-2xl"></i>
              <Link to="/parent"> <li className="text-2xl font-bold">Parent</li> </Link>
            </div>
            {/* attendance */}
             <div className="flex gap-7 ml-6  mt-12">
               <i className="fa-solid fa-calendar-days text-2xl"></i>
               <Link to="attendance"><li className="text-2xl font-bold">Attendace</li> </Link>
            </div>
            {/* help */}
             <div className="flex gap-7 ml-6  mt-12">
               <i className="fa-solid fa-headphones text-2xl"></i>
              <Link to="help"> <li className="text-2xl font-bold">Help</li> </Link>
            </div>
           

            </ul>
           

        </div>
    </div>
}

export default Header