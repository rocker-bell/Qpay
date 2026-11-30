import {Routes, Route} from "react-router-dom";
import Qpay from "./Components/Qpay";
import Features from "./Components/Features";
import About from "./Components/About";
import Security from "./Components/Security";

const App = () => {
  return (
    <>
        <Routes>

              <Route path="/"  element={<Qpay/>}  />
              <Route path="/features"  element={<Features/>}  />
              <Route path="/About"  element={<About/>}  />
              <Route path="/Security"  element={<Security/>}  />

        </Routes>
    
    
    </>
  )
}

export default App;