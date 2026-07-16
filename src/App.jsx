import { useState } from 'react'
import './App.css'
import { StateCompo } from './Context/StateCompo'
import { Route, Routes } from 'react-router-dom'
import { ProductRoutes } from './Routes/ProductRoutes'

function App() {

  return (
    <>
  
      <Routes>
        <Route path='/*' element={<ProductRoutes/>}></Route>
      </Routes>
   
    </>
  )
}
export default App;
