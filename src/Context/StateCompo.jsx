import React from 'react'
import { useProduct } from '../Hooks/useProduct'
import { createContext } from 'react'

export const ProductContext= createContext();

export const StateCompo= ({children})=> {

    
    const ProductLogic= useProduct();

    return (
        <ProductContext.Provider
        value={
            ProductLogic
        }
        >
            {children}
        </ProductContext.Provider>

    )
}
