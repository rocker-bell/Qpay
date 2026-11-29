import {Routes, Route} from "react-router-dom";
import Qpay from "./Components/Qpay";
const App = () => {
  return (
    <>
        <Routes>

              <Route path="/"  element={<Qpay/>}  />
        </Routes>
    
    
    </>
  )
}

export default App;