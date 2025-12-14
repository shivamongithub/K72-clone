import { Link, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import Agence from "./pages/Agence"



function App() {
  

  return (
    <>
    {/* <Link to='/home'>Home</Link>
    <Link to='/projects'>Projects</Link>
    <Link to='/agence'>Agence</Link> */}
     <Routes>
      <Route path="/home" element={<Home />}/>
      <Route path="/agence" element={<Agence />}/>
      <Route path="/projects" element={<Projects />}/>
     </Routes>
    </>
  )
}

export default App
