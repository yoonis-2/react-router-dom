import { Route, Routes } from "react-router-dom"
import Header from "./components/header"
import Courses from "./courses"
import Product from "./product"
import Parent from "./parent"
import Service from "./service"
import Attendance from "./attendace"
import Help from "./help"


function App(){
  return <div className="flex gap-5">
    <Header/>
   <Routes>
    <Route path="/" element={<Courses/>}/>
    <Route path="/product" element={<Product/>}/>
    <Route path="/service" element={<Service/>}/>
    <Route path="/parent" element={<Parent/>}/>
    <Route path="/attendance" element={<Attendance/>}/>
    <Route path="/help" element={<Help/>}/>
   </Routes>
  </div>
}

export default App