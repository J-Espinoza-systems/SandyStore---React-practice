import { useState } from 'react'
import './App.css'
import { ProductTable } from './Component/ProductTable'
import { useProduct } from './Hooks/useProduct'
import { FormProduct } from './Component/FormProduct'
import SearchProduct from './Component/SearchProduct'
import { Route, Routes } from 'react-router-dom'
import { ProductRoutes } from './Routes/ProductRoutes'

function App() {
  const{products,filtrerProducts,formData,idUpdate,visibleForm, deletedProduct, reloadData,preparingUpdate,
            handleSubmit, handleSearch, setVisibleForm, setFormData}= useProduct();
  return (

    <Routes>

    <Route path='/*' element={<ProductRoutes
        products={products}
        deletedProduct={deletedProduct}
        reloadData={reloadData}
        preparingUpdate={preparingUpdate}
        setVisibleForm={setVisibleForm}
        filtrerProducts={filtrerProducts}
    />}/>

    </Routes>
  )
}
export default App;
