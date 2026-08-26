import axios, { Axios } from "axios";

const BASE_URL= 'http://localhost:8082/product';

export const getProducts = async()=>{
    const response = await axios.get(BASE_URL);
        return response.data;
}

export const getProductById= async(id)=>{
    const response = await axios.get(`${BASE_URL}/${id}`);
        return response.data;
}
export const getProductByName= async (name)=>{
    const response = await axios.get(`${BASE_URL}/name/${name}`);
        return response.data;
}

export const getProductByAllName= async (name)=>{
    const response = await axios.get(`${BASE_URL}/allName/${name}`);
        return response.data;
    }
export const createProduct= async (product)=>{
    const response= await axios.post(BASE_URL,product);
        return response.data;
}
export const updateProduct= async(id, product)=>{
    const response = await axios.put(`${BASE_URL}/${id}`,product);
        return response.data;
}

export const deleteProduct= async(id)=>{
    await axios.delete(`${BASE_URL}/${id}`);
}      