import { updateProduct } from "../Service/ProductService"
import{ ProductContext } from "../Context/StateCompo"
import { useContext } from "react";

export const ProductTable= ()=>{
    const {filtrerProducts,deletedProduct, reloadData, preparingUpdate, setVisibleForm} = useContext(ProductContext);
    return(
    <>
        <div className="contariner mt-5">
            <div className="w-75 mx-auto">
            <table className="table table-striped table-hover table-bordered align-middle">
                <thead>
                    <tr>
                        <th className="bg-secondary text-uppercase text-light ps-3">id</th>
                        <th className="bg-secondary text-uppercase text-light">name</th>
                        <th className="bg-secondary text-uppercase text-light">price</th>
                        <th className="bg-secondary text-uppercase text-light">description</th>
                        <th className="bg-secondary text-uppercase text-light">stock</th>
                        <th className="bg-secondary text-uppercase text-light">Time Created</th>
                        <th className=" bg-secondary"> ACTIONS</th>
                    </tr>
                </thead>
                <tbody>
                    {filtrerProducts.length>0?(filtrerProducts.map((p)=>(
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price}</td>
                            <td>{p.description}</td>
                            <td>{p.stock}</td>
                            <td>{p.createdAt}</td>

                            <td>
                                <div className="d-flex gap-1"> 
                                    <button 
                                    className="btn btn-danger btn-sm"
                                    onClick={()=>deletedProduct(p.id)}>delete</button>
                                    
                                    <button 
                                    className="btn btn-warning btn-sm"
                                    onClick={()=>preparingUpdate(p, p.id)}>update</button>
                                </div>
                            </td>
                        </tr>
                    ))):
                        (
                            <tr><td colSpan={"2"}>No se encontraron Productos</td></tr>
                        )
                    }
                </tbody>
            </table>
                <div className="d-flex justify-content-center gap-2 mt-3">
                    <button 
                    className="btn btn-outline-secondary"
                    onClick={()=> reloadData()}>reload</button>

                    <button 
                    className="btn btn-primary"
                    onClick={()=> setVisibleForm(true)}>create</button>
                </div>
            </div>
        </div>
    </>
    )
}