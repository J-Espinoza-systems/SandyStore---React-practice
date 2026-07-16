import { Navigate, Route, Routes } from "react-router-dom"
import { ProductTable } from "../Component/ProductTable"
import { StateCompo } from "../Context/StateCompo"
import SearchProduct from "../Component/SearchProduct"
import { ProductContext } from "../Context/StateCompo"
import { FormProduct } from "../Component/FormProduct"
import { useContext } from "react"

export const ProductRoutes = () =>{

    const{visibleForm}= useContext(ProductContext);
    
    return(
        <>
        
        <Routes>
            <Route path="/" element={<Navigate to={"/products"} />}/>
            <Route path="/products" element={
                    <>
                    {visibleForm ? 
                    <FormProduct/>
                    :
                    <>
                    <SearchProduct/>
                    <ProductTable/>
                    </>
                    }
                </>}
            />
        </Routes>
        
        </>
    )
}