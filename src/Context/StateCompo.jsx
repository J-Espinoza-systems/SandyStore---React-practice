import { createContext } from "react";
import { useProduct } from "../Hooks/useProduct"

export const ProductContext= createContext();

export const StateCompo=({children})=>{
    const ProductLogic= useProduct();

    return(
    <ProductContext.Provider
    value={ProductLogic}>
        {children}
    </ProductContext.Provider>
    );
}