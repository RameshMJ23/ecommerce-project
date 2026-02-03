import axios from 'axios';
import { useSearchParams } from 'react-router';
import { Header } from '../../components/Header';
import { useEffect, useState } from 'react';
import { ProductGrid } from './ProductGrid';
import './HomePage.css';

function Homepage({cart, loadCart}) {

  const [products, setProducts] = useState([]);

  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search");

  useEffect(() => {

    let api = searchQuery 
      ? `api/products?search=${searchQuery}`
      : 'api/products';
    // function parameter in the useEffect can't be async 
    // Hence we create a new async function to use await
    const fetchData = async () => {
      const response = await axios.get(api);
      setProducts(response.data);
    }
    
    fetchData();
  }, [searchQuery]);

  return (
    <>
      <title>Ecommerce project</title>
      <link rel="icon" href="home-favicon.png"/>

      <Header cart={cart}/>

      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart}/>
      </div>
    </>
  )
}

export default Homepage;
