import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ProductTable } from '../Component/ProductTable'

export const ProductRoutes = ({filtrerProducts,products,deletedProduct,reloadData,preparingUpdate,setVisibleForm})=> {

    return (
        <Routes>
            <Route path='product' element={<ProductTable
                    products={products}
                    deletedProduct={deletedProduct}
                    reloadData={reloadData}
                    preparingUpdate={preparingUpdate}
                    setVisibleForm={setVisibleForm}
                    filtrerProducts={filtrerProducts}
                />
            }/>
            <Route path='/' element={<Navigate to={"/product"}/>}/>
        </Routes>
    )
}
