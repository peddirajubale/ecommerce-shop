import { useState, useEffect} from "react";
import ProductCard from "../ProductCard";
import Cookies from 'js-cookie'

import "./index.css";

const AllProductsSection = () => {
  const [productsList, setProductsList] = useState([]);

    useEffect(()=>{
        getProducts()
    },[])

    const getProducts = async ()=>{
        const jwtToken = Cookies.get('jwt_token')
        const api = "https://apis.ccbp.in/products"
        const options = {
            method:"GET",
            headers:{
                Authorization:`Bearer ${jwtToken}`
            }
        }
        const response = await fetch(api,options)
        if (response.ok) {
      const fetchedData = await response.json();
      const updatedData = fetchedData.products.map((product) => ({
        id: product.id,
        title: product.title,
        brand: product.brand,
        price: product.price,
        imageUrl: product.image_url,
        rating: product.rating,
      }));
      setProductsList(updatedData);
    }
    }

  const renderProductsList = () => (
    <div>
      <h1 className="products-list-heading">All Products</h1>
      <ul className="products-list">
        {productsList.map((product) => (
          <ProductCard productData={product} key={product.id} />
        ))}
      </ul>
    </div>
  );

  return <>{renderProductsList()}</>;
};

export default AllProductsSection;
