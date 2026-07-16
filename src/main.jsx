import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router-dom';
import { StateCompo } from './Context/StateCompo.jsx';
createRoot(document.getElementById('root')).render(


  
  <StrictMode>
    <StateCompo>
      <BrowserRouter>
      <App /> 
    </BrowserRouter>
    </StateCompo>
    
    
  </StrictMode>,
)
