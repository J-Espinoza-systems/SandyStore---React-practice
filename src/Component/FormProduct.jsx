
import { useContext } from "react"
import { ProductContext } from "../Context/StateCompo"

export const FormProduct= ()=>{
    const {setFormData,handleSubmit, idUpdate, formData}= useContext(ProductContext);
    const handleChange= (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    return(
        <>
        <div className="card w-75 mx-auto mb-4 mt-5 bg-dark text-light border-secondary">
            <div className="card-body">
                <h5 className="card-title mb-3">Nuevo Producto</h5>
            <form  className="row g-3" onSubmit={handleSubmit}>

                <div className="col-md-4">
                    <input
                        type="text" 
                        className="form-control bg-dark text-light border-secondary"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="name"
                    />
                </div>

                <div className="col-md-2">
                <input
                    type="number"
                    className="form-control bg-dark text-light border-secondary"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="price"
                />
                </div>
                <div className="col-md-4">
                <input
                    type="text"
                    name="description"
                    className="form-control bg-dark text-light border-secondary"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="description"
                />
                </div>
                <div className="col-md-2">
                <input
                    type="number"
                    className="form-control bg-dark text-light border-secondary"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="stock"
                />
                </div>
                <div className="col-md-4 text-center">
                <button type="submit"
                        className="btn btn-success w-100">
                    {idUpdate? "update": "create"}
                </button>
                </div>
            </form>
            </div>
        </div>
        </>
    )
}
