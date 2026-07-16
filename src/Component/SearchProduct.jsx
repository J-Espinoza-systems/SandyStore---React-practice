import React, { useContext, useState } from 'react'
import { ProductContext } from '../Context/StateCompo';
export default function SearchProduct() {

    const {handleSearch}=useContext(ProductContext);

    const [searchItem, setSearchItem]= useState("");

    const handleButtonClick=()=>{
        handleSearch(searchItem);
        setSearchItem("");
    }
    return (
        <div className='container mt-4'>
            <h1 className="text-center h3 mb-3">SEARCH PRODUCT FOR ID</h1>

            <div className="row g-2 justify-content-center">
                <div className='col-8'>
                    <input
                    className="form-control"
                    value={searchItem}
                    onChange={(e)=> setSearchItem(e.target.value)}
                    placeholder='buscar por nombre'
                    />
                </div>
                    <div className='col-2'>
                        <button 
                        className="btn btn-success primary w-100"
                        onClick={()=>handleButtonClick()}>Buscar</button>
                    </div>
            </div>
        </div>
    )
}
