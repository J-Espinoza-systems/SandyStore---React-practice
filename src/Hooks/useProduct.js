import { useEffect, useState } from "react"
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getProductByName } from "../Service/ProductService"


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
            setProducts(products.filter(p=> p.id !== id));
        }

        const preparingUpdate=(p,id)=>{
            setFormData(p)
            setIdUpdate(id);
            setVisibleForm(true);
            
        }

        const handleSearch = async(name)=>{
            console.log(products)
            console.log(filtrerProducts)
            console.log(name)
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
                const resultSearch= await getProductByName(name);
                    setFiltrerProducts(Array.isArray(resultSearch)? resultSearch: [resultSearch]);
                }
            } catch (error) {
                setFiltrerProducts([]);
                console.log("el producto no existe")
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
                } catch (error) {
                    console.error(error);
                }finally{
                    setFormData(DATA_INITIAL);
                    setIdUpdate(null);
                    setVisibleForm(false)
                    reloadData();
                }
        }
        return{
            products,
            formData,
            idUpdate,
            visibleForm,
            filtrerProducts,

            setFormData,
            setVisibleForm,
            deletedProduct,
            reloadData,
            preparingUpdate,
            handleSubmit,
            handleSearch,

        }
}