import { useEffect, useState } from "react"
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getProductByAllName } from "../Service/ProductService"


export const useProduct = ()=>{
        const DATA_INITIAL= {
            name: "",
            price:"",
            description:"",
            stock:"",
        }

        const[products, setProducts]= useState([]);
        const [filtrerProducts, setFiltrerProducts]= useState([]);

     

        const[formData, setFormData]=  useState(DATA_INITIAL);
        const[idUpdate, setIdUpdate]= useState(null);
        const[visibleForm, setVisibleForm]= useState(false);
        const[errors, setErrors]= useState({})
        
        useEffect(()=>{
            const getData = async ()=>{
                const data = await getProducts();
                setProducts(data);
                setFiltrerProducts(data);
            };
            getData();
        }, [])


    
        const reloadData = async()=>{
            const data= await getProducts();
            setFiltrerProducts(data);
        }

        const deletedProduct = async(id)=>{
            await deleteProduct(id);
            reloadData();
        }

        const preparingUpdate=(p,id)=>{
            setFormData(p)
            setIdUpdate(id);
            setVisibleForm(true);
            
        }
        const handleCancel= ()=>{
            setFormData(DATA_INITIAL),
            setIdUpdate(null),
            setVisibleForm(false),
            setErrors({})
        }

        const handleSearch = async(name)=>{
            if(!name.trim()){
                setFiltrerProducts(products);
                return;
            }

            const isId= /^\d+$/.test(name);
            try {
                if(isId){
                    const resultSearch= await getProductById(name);
                    setFiltrerProducts(Array.isArray(resultSearch)? resultSearch:[resultSearch]);
                }else{
                const resultSearch= await getProductByAllName(name);
                    setFiltrerProducts(resultSearch);
                }
            } catch (error) {
                setFiltrerProducts([]);
            }
        }
        

        const handleSubmit = async(e)=>{
            e.preventDefault();
                try {
                    if(idUpdate){
                        await updateProduct(idUpdate,formData);
                    }else{
                        await createProduct(formData);
                    }
                    handleCancel();
                    reloadData();

                } catch (error) {
                    const data= error.response.data;
                        if(typeof data == "string"){
                            setErrors({general: data})
                        }else{
                            setErrors(data)
                        }
                }
                    
                
        }
        return{
            products,
            formData,
            idUpdate,
            visibleForm,
            filtrerProducts,
            errors,
            
            handleCancel,
            setErrors,
            setFormData,
            setVisibleForm,
            deletedProduct,
            reloadData,
            preparingUpdate,
            handleSubmit,
            handleSearch,

        }
}