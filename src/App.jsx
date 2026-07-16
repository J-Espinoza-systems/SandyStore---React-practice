import { useState } from 'react'
import './App.css'
import { ProductTable } from './Component/ProductTable'
import { useProduct } from './Hooks/useProduct'
import { FormProduct } from './Component/FormProduct'
import SearchProduct from './Component/SearchProduct'
import { StateCompo } from './Context/StateCompo'


function App() {

  return (
    <>
      <StateCompo>
          <SearchProduct/>
          <FormProduct/>
          <ProductTable/>
      </StateCompo>
    </>
  )
}
export default App;
