
import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Login from './Pages/login'
import Error404 from './Pages/Error404'
import Nav from './componets/Nav'
import Background from './componets/Background'
import Cartoption from './componets/Cartoption'
import Conditional from './componets/Conditional'
import Effectbasics from './componets/Effectbasics'
import Simplestate from './componets/Simplestate'

import { BrowserRouter as Router,Routes,Route} from 'react-router-dom'


function App() { 
  


   

  return (
    
    <div>
      <Effectbasics />
      <Background />
      <Cartoption />
      <Conditional />
      <Simplestate />
      {/* <Router>
        <Nav />
           <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path='*'element={<Error404 />} />
             
        </Routes>
      </Router> */}
      

    </div>
   )};


export default App
