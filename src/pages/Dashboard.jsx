import React, { useState, useEffect } from "react";
import { getProducts } from "../API/productapi";


function Dashboard(){
    const [products, setProducts] = useState([]);
   async function fetchData(){
    const data = await getProducts();
    setProducts(data);

    }
    useEffect(()=>{
        fetchData();
    },[])
    return(
        <>
        
        </>
    )
}

export default Dashboard